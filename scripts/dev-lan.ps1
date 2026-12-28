param(
  [Parameter(Position = 0)]
  [ValidateSet("on", "off", "status", "firewall-on", "firewall-off")]
  [string]$Action = "status",

  [Parameter()]
  [ValidateRange(1, 65535)]
  [int]$Port = 3000,

  [Parameter()]
  [string]$Address
)

$ErrorActionPreference = "Stop"
$projectRoot = Split-Path -Parent $PSScriptRoot
$statePath = Join-Path $projectRoot ".next\dev-lan-state.json"
$firewallStatePath = Join-Path $projectRoot ".next\dev-lan-firewall.json"
$ruleName = "DispoceJour-Dev-LAN-$Port"
$logPath = Join-Path $projectRoot ".next\dev-lan.log"
$errorLogPath = Join-Path $projectRoot ".next\dev-lan-error.log"

function Test-IsAdministrator {
  $identity = [Security.Principal.WindowsIdentity]::GetCurrent()
  $principal = [Security.Principal.WindowsPrincipal]::new($identity)
  return $principal.IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)
}

function Get-ProjectLanAddress {
  $interfaces = [Net.NetworkInformation.NetworkInterface]::GetAllNetworkInterfaces() |
    Where-Object { $_.OperationalStatus -eq [Net.NetworkInformation.OperationalStatus]::Up -and $_.NetworkInterfaceType -in @([Net.NetworkInformation.NetworkInterfaceType]::Ethernet, [Net.NetworkInformation.NetworkInterfaceType]::Wireless80211) }
  foreach ($interface in $interfaces) {
    $hasGateway = @($interface.GetIPProperties().GatewayAddresses | Where-Object { $_.Address.AddressFamily -eq [Net.Sockets.AddressFamily]::InterNetwork -and $_.Address.ToString() -ne "0.0.0.0" }).Count -gt 0
    if (-not $hasGateway) { continue }
    foreach ($unicast in $interface.GetIPProperties().UnicastAddresses) {
      $ip = $unicast.Address
      if ($ip.AddressFamily -ne [Net.Sockets.AddressFamily]::InterNetwork) { continue }
      $bytes = $ip.GetAddressBytes()
      $isPrivate = $bytes[0] -eq 10 -or
        ($bytes[0] -eq 192 -and $bytes[1] -eq 168) -or
        ($bytes[0] -eq 172 -and $bytes[1] -ge 16 -and $bytes[1] -le 31)
      if ($isPrivate) { return $ip.ToString() }
    }
  }
  throw "Aucune adresse IPv4 privée active avec passerelle n’a été trouvée."
}

function Get-SavedState {
  if (-not (Test-Path -LiteralPath $statePath)) { return $null }
  try { return Get-Content -LiteralPath $statePath -Raw | ConvertFrom-Json }
  catch { throw "Le fichier d’état LAN est illisible. Lancez 'off' puis 'on' pour repartir proprement." }
}

function Remove-LanFirewallRule {
  Get-NetFirewallRule -DisplayName $ruleName -ErrorAction SilentlyContinue |
    Remove-NetFirewallRule -ErrorAction SilentlyContinue
}

function Set-LanFirewallRule([string]$FirewallAction, [string]$LanAddress) {
  if (-not (Test-IsAdministrator)) { throw "La gestion du pare-feu doit être lancée avec les droits administrateur." }
  if ($FirewallAction -eq "firewall-off") {
    Remove-LanFirewallRule
    Remove-Item -LiteralPath $firewallStatePath -Force -ErrorAction SilentlyContinue
    return
  }

  Remove-LanFirewallRule
  New-NetFirewallRule `
    -DisplayName $ruleName `
    -Direction Inbound `
    -Action Allow `
    -Protocol TCP `
    -LocalPort $Port `
    -LocalAddress $LanAddress `
    -RemoteAddress LocalSubnet `
    -Profile Private `
    -Description "Accès temporaire au serveur de développement DispoceJour depuis le sous-réseau local privé." | Out-Null
  @{ Address = $LanAddress; Port = $Port } | ConvertTo-Json | Set-Content -LiteralPath $firewallStatePath -Encoding UTF8
}

function Invoke-FirewallAction([string]$FirewallAction, [string]$LanAddress) {
  if ($FirewallAction -eq "firewall-on" -and (Test-Path -LiteralPath $firewallStatePath)) {
    try {
      $firewallState = Get-Content -LiteralPath $firewallStatePath -Raw | ConvertFrom-Json
      if ($firewallState.Address -eq $LanAddress -and [int]$firewallState.Port -eq $Port) { return }
    } catch { }
  }
  if (Test-IsAdministrator) {
    Set-LanFirewallRule -FirewallAction $FirewallAction -LanAddress $LanAddress
    return
  }
  $argumentLine = "-NoProfile -ExecutionPolicy Bypass -File `"$PSCommandPath`" $FirewallAction -Port $Port"
  if ($LanAddress) { $argumentLine += " -Address $LanAddress" }
  try { $elevated = Start-Process -FilePath "powershell.exe" -Verb RunAs -ArgumentList $argumentLine -Wait -PassThru }
  catch {
    $manualCommand = "npm run dev:lan -- $FirewallAction"
    if ($LanAddress) { $manualCommand += " -Address $LanAddress" }
    throw "Windows n’a pas pu ouvrir la demande UAC. Lancez '$manualCommand' dans PowerShell administrateur, puis relancez la bascule depuis un terminal normal."
  }
  if ($elevated.ExitCode -ne 0) { throw "La règle pare-feu n’a pas été modifiée. Vérifiez l’autorisation Windows ou lancez 'npm run dev:lan -- off'." }
}

function Stop-SavedServer {
  $state = Get-SavedState
  if ($state -and $state.ProcessId) {
    $process = Get-Process -Id ([int]$state.ProcessId) -ErrorAction SilentlyContinue
    if ($process -and $state.StartTime -and $process.StartTime.ToUniversalTime().ToString("o") -eq $state.StartTime) {
      & taskkill.exe /PID ([string]$process.Id) /T /F | Out-Null
    }
  }
  Remove-Item -LiteralPath $statePath -Force -ErrorAction SilentlyContinue
}

if ($Action -in @("firewall-on", "firewall-off")) {
  Set-LanFirewallRule -FirewallAction $Action -LanAddress $Address
  exit 0
}

if ($Action -eq "status") {
  $state = Get-SavedState
  if ($state) {
    $process = Get-Process -Id ([int]$state.ProcessId) -ErrorAction SilentlyContinue
    if ($process) {
      Write-Output "Accès LAN actif : http://$($state.Address):$Port"
      Write-Output "Serveur PID $($state.ProcessId) ; règle pare-feu limitée au réseau local privé."
      exit 0
    }
  }
  Write-Output "Accès LAN inactif."
  exit 0
}

if ($Action -eq "off") {
  Stop-SavedServer
  Invoke-FirewallAction -FirewallAction "firewall-off" -LanAddress ""
  Write-Output "Accès LAN désactivé : serveur arrêté et règle pare-feu retirée."
  exit 0
}

$existingState = Get-SavedState
if ($existingState) {
  $existingProcess = Get-Process -Id ([int]$existingState.ProcessId) -ErrorAction SilentlyContinue
  if ($existingProcess) {
    Write-Output "Accès LAN déjà actif : http://$($existingState.Address):$Port"
    exit 0
  }
  Stop-SavedServer
}

$lanAddress = Get-ProjectLanAddress
$occupied = Get-NetTCPConnection -State Listen -LocalPort $Port -ErrorAction SilentlyContinue
if ($occupied) {
  throw "Le port $Port est déjà utilisé. Arrêtez le serveur existant avant d’activer l’accès LAN."
}

Invoke-FirewallAction -FirewallAction "firewall-on" -LanAddress $lanAddress

try {
  $nextCli = Join-Path $projectRoot "node_modules\next\dist\bin\next"
  if (-not (Test-Path -LiteralPath $nextCli)) { throw "Next.js est absent. Lancez npm install avant l’activation LAN." }
  $node = (Get-Command node.exe -ErrorAction Stop).Source
  $arguments = @($nextCli, "dev", "--hostname", $lanAddress, "--port", [string]$Port)
  $server = Start-Process `
    -FilePath $node `
    -ArgumentList $arguments `
    -WorkingDirectory $projectRoot `
    -RedirectStandardOutput $logPath `
    -RedirectStandardError $errorLogPath `
    -WindowStyle Hidden `
    -PassThru

  $ready = $false
  for ($attempt = 0; $attempt -lt 20; $attempt++) {
    Start-Sleep -Milliseconds 500
    $listener = Get-NetTCPConnection -State Listen -LocalPort $Port -LocalAddress $lanAddress -ErrorAction SilentlyContinue
    if ($listener) { $ready = $true; break }
    if ($server.HasExited) { break }
  }
  if (-not $ready) { throw "Le serveur n’a pas démarré. Consultez .next/dev-lan-error.log." }

  $state = @{
    Address = $lanAddress
    ProcessId = $server.Id
    StartTime = $server.StartTime.ToUniversalTime().ToString("o")
    Port = $Port
  }
  $state | ConvertTo-Json | Set-Content -LiteralPath $statePath -Encoding UTF8
  Write-Output "Accès LAN activé : http://$lanAddress`:$Port"
  Write-Output "Depuis un appareil du même réseau privé, ouvrez cette adresse. Pour couper l’accès : npm run dev:lan -- off"
} catch {
  if ($server -and -not $server.HasExited) {
    & taskkill.exe /PID ([string]$server.Id) /T /F | Out-Null
  }
  Invoke-FirewallAction -FirewallAction "firewall-off" -LanAddress ""
  Remove-Item -LiteralPath $statePath -Force -ErrorAction SilentlyContinue
  throw
}
