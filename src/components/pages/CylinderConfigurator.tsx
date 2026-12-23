"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type ModelId = "m1" | "m2" | "m3";
type Need = "remplacer" | "nouvelle" | "meme" | "ancien" | "organigramme" | "special";
type Side = "cle" | "bouton" | "rien";
type Finish = "laiton" | "nickele" | "noir" | "inox";
type Protection = "croch" | "perc" | "bump" | "casse" | "arr" | "cle";
type SameKey = "non" | "cyl" | "cadenas";

interface Configuration {
  need: Need;
  model: ModelId;
  exterior: Side;
  interior: Side;
  lengthA: number;
  lengthB: number;
  glassDoor: boolean;
  specialType: string;
  protections: Protection[];
  emergency: boolean;
  reversible: boolean;
  propertyCard: boolean;
  finish: Finish;
  keys: number;
  extraKeys: number;
  engraving: string;
  sameKey: SameKey;
  cylinderCount: number;
  organigramCount: number;
  currentBrand: string;
  currentModel: string;
  keyNumber: string;
  hasCurrentCard: boolean;
  confirmedMeasurements: boolean;
}

interface ConfiguredCartLine {
  id: string;
  name: string;
  price: number;
  quantity: number;
  details: string;
  priceNote?: string;
  delivery: string;
}

interface CylinderConfiguratorProps {
  onAddToCart: (lines: ConfiguredCartLine[]) => void;
}

const STEPS = ["Besoin", "Forme", "Longueurs", "Sécurité", "Protections", "Confort", "Clés", "Même clé", "Récapitulatif"];
const STANDARD_SIZES = [[30, 30], [30, 40], [35, 35], [40, 40], [30, 50]] as const;
const MODELS: Record<ModelId, { name: string; level: number; price: number; protections: Protection[]; emergency: boolean }> = {
  m1: { name: "ABUS Bravus MX Magnet", level: 3, price: 182, protections: ["croch", "perc", "bump", "casse", "arr", "cle"], emergency: true },
  m2: { name: "Barillet standard", level: 1, price: 14.9, protections: ["croch"], emergency: false },
  m3: { name: "Barillet connecté à empreinte", level: 4, price: 149, protections: ["croch", "perc", "casse"], emergency: true },
};
const LEVEL_MODELS: Partial<Record<number, ModelId>> = { 1: "m2", 3: "m1", 4: "m3" };
const NEEDS: { value: Need; icon: string; title: string; description: string }[] = [
  { value: "remplacer", icon: "🔧", title: "Remplacer mon cylindre", description: "Même porte, nouveau cylindre" },
  { value: "nouvelle", icon: "🚪", title: "Sécuriser une nouvelle porte", description: "" },
  { value: "meme", icon: "🔑", title: "Même clé pour plusieurs portes", description: "Cylindres s’entrouvrants" },
  { value: "ancien", icon: "🗝", title: "Garder mes clés actuelles", description: "Cylindre sur numéro" },
  { value: "organigramme", icon: "🏢", title: "Organigramme de clés", description: "Immeuble, entreprise" },
  { value: "special", icon: "⚙️", title: "Cylindre spécial", description: "Rond, ovale, batteuse, électronique" },
];
const PROTECTIONS: { value: Protection; icon: string; label: string }[] = [
  { value: "croch", icon: "🔒", label: "Anti-crochetage" },
  { value: "perc", icon: "🔩", label: "Anti-perçage" },
  { value: "bump", icon: "⚡", label: "Anti-bumping" },
  { value: "casse", icon: "🔨", label: "Anti-casse" },
  { value: "arr", icon: "⛓️", label: "Anti-arrachement" },
  { value: "cle", icon: "🗝️", label: "Clé protégée" },
];
const FINISHES: { value: Finish; label: string; icon: string }[] = [
  { value: "laiton", label: "Laiton", icon: "🟡" },
  { value: "nickele", label: "Nickelé", icon: "⚪" },
  { value: "noir", label: "Noir", icon: "⚫" },
  { value: "inox", label: "Inox", icon: "🔘" },
];
const INITIAL_CONFIG: Configuration = {
  need: "remplacer",
  model: "m1",
  exterior: "cle",
  interior: "cle",
  lengthA: 30,
  lengthB: 30,
  glassDoor: false,
  specialType: "suisse",
  protections: [],
  emergency: false,
  reversible: false,
  propertyCard: false,
  finish: "laiton",
  keys: 3,
  extraKeys: 0,
  engraving: "",
  sameKey: "non",
  cylinderCount: 2,
  organigramCount: 10,
  currentBrand: "",
  currentModel: "",
  keyNumber: "",
  hasCurrentCard: false,
  confirmedMeasurements: false,
};

function formatPrice(price: number) {
  return `${price.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €`;
}

function ChoiceCard({
  icon,
  title,
  description,
  selected,
  disabled,
  reason,
  onClick,
}: {
  icon: string;
  title: string;
  description?: string;
  selected: boolean;
  disabled?: boolean;
  reason?: string;
  onClick: () => void;
}) {
  return (
    <button
      className="xpc"
      type="button"
      aria-pressed={selected}
      disabled={disabled}
      title={reason}
      onClick={onClick}
    >
      <span className="pe" aria-hidden="true">{icon}</span>
      <b>{title}</b>
      <small>{reason || description}</small>
    </button>
  );
}

function CylinderDiagram({ lengthA, lengthB, interior }: { lengthA: number; lengthB: number; interior: Side }) {
  const a = Math.max(42, Math.min(182, lengthA * 0.65));
  const b = interior === "rien" ? 0 : Math.max(42, Math.min(182, lengthB * 0.65));
  const center = 300;
  const start = center - a;
  const end = center + b;
  return (
    <svg className="xsch" viewBox="0 0 600 150" role="img" aria-label={`Schéma du cylindre : côté extérieur A ${lengthA} mm${b ? `, côté intérieur B ${lengthB} mm` : ""}`}>
      <rect x={start} y="34" width={end - start} height="64" rx="8" fill="#C9D0D4" stroke="#8A9298" strokeWidth="3" />
      <circle cx={center} cy="66" r="9" fill="#8A9298" />
      <rect x={start - 7} y="52" width="14" height="28" rx="3" fill="#23282C" />
      {interior === "cle" && <rect x={end - 7} y="52" width="14" height="28" rx="3" fill="#23282C" />}
      {interior === "bouton" && <circle cx={end + 22} cy="66" r="20" fill="#23282C" stroke="#FFC800" strokeWidth="3" />}
      <path d={`M${start} 116v10M${center} 116v10M${start} 122H${center}`} stroke="currentColor" strokeWidth="2" />
      <text x={(start + center) / 2} y="112" textAnchor="middle" fill="currentColor" fontSize="13" fontWeight="700">A = {lengthA} mm</text>
      <text x={(start + center) / 2} y="142" textAnchor="middle" fill="currentColor" fontSize="12">Extérieur</text>
      {b > 0 && (
        <>
          <path d={`M${center} 116v10M${end} 116v10M${center} 122H${end}`} stroke="currentColor" strokeWidth="2" />
          <text x={(center + end) / 2} y="112" textAnchor="middle" fill="currentColor" fontSize="13" fontWeight="700">B = {lengthB} mm</text>
          <text x={(center + end) / 2} y="142" textAnchor="middle" fill="currentColor" fontSize="12">Intérieur</text>
        </>
      )}
    </svg>
  );
}

export function CylinderConfigurator({ onAddToCart }: CylinderConfiguratorProps) {
  const [config, setConfig] = useState<Configuration>(INITIAL_CONFIG);
  const [step, setStep] = useState(0);
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => window.scrollTo(0, 0));
    return () => window.cancelAnimationFrame(frame);
  }, []);
  const model = MODELS[config.model];
  const quantity = config.need === "organigramme"
    ? config.organigramCount
    : config.need === "meme" || config.sameKey === "cyl"
      ? config.cylinderCount
      : 1;
  const standardSize = STANDARD_SIZES.some(([a, b]) => a === config.lengthA && b === config.lengthB);
  const extraCharges = Array.from(new Set([
    ...(!standardSize ? ["longueurs hors liste"] : []),
    ...(config.finish !== "laiton" ? ["finition"] : []),
    ...(config.emergency ? ["débrayable"] : []),
    ...(config.reversible ? ["clé réversible"] : []),
    ...(config.propertyCard ? ["carte de propriété"] : []),
    ...(config.need === "meme" || config.sameKey === "cyl" ? ["s’entrouvrant"] : []),
    ...(config.need === "ancien" ? ["sur numéro"] : []),
    ...(config.need === "organigramme" ? ["organigramme"] : []),
    ...(config.need === "special" ? ["cylindre spécial"] : []),
    ...(config.extraKeys > 0 ? ["clés en plus"] : []),
    ...(config.engraving ? ["gravure"] : []),
  ])).filter(Boolean);
  const totalPrice = model.price * quantity;
  const priceLabel = extraCharges.length
    ? `${totalPrice ? `À partir de ${formatPrice(totalPrice)} + ` : ""}suppléments à confirmer`
    : formatPrice(totalPrice);

  let minimumDays = standardSize && config.need !== "special" ? 10 : 8;
  let maximumDays = standardSize && config.need !== "special" ? 15 : 10;
  let daySuffix = standardSize && config.need !== "special" ? "jours" : "jours ouvrés";
  const longLead = config.need === "meme" || config.sameKey === "cyl" || config.need === "organigramme" ||
    config.need === "ancien" || Boolean(config.engraving) || (config.extraKeys > 0 && config.propertyCard);
  if (longLead) {
    minimumDays = 25;
    maximumDays = 30;
    daySuffix = "jours ouvrés";
  }

  const errors: string[] = [];
  if (config.exterior !== "cle") errors.push("Il faut une entrée de clé côté extérieur.");
  if (!(config.lengthA >= 5 && config.lengthA <= 200 && config.lengthA % 5 === 0)) errors.push("La longueur A doit être un multiple de 5 mm, entre 5 et 200 mm.");
  if (config.interior !== "rien" && !(config.lengthB >= 5 && config.lengthB <= 200 && config.lengthB % 5 === 0)) errors.push("La longueur B doit être un multiple de 5 mm, entre 5 et 200 mm.");
  if (config.engraving.length > 9) errors.push(`La gravure est limitée à 9 caractères (vous en avez ${config.engraving.length}).`);
  if ((config.need === "meme" || config.sameKey === "cyl") && config.cylinderCount < 2) errors.push("Pour des clés identiques, il faut au moins 2 cylindres.");
  if (config.need === "organigramme" && !(config.organigramCount >= 1 && config.organigramCount <= 500)) errors.push("Indiquez entre 1 et 500 cylindres pour l’organigramme.");
  if (config.need === "ancien" && (!config.currentBrand.trim() || !config.keyNumber.trim())) errors.push("Indiquez la marque et le numéro de votre cylindre actuel.");
  if (config.extraKeys > 0 && config.protections.includes("cle") && !config.propertyCard) errors.push("Pour des clés en plus avec clé protégée, la carte de propriété est obligatoire.");
  const warnings: string[] = [];
  if (config.glassDoor && config.interior === "bouton") warnings.push("Un bouton intérieur est déconseillé sur une porte vitrée : la vitre pourrait être cassée pour tourner le bouton.");
  if (config.need === "ancien" && !config.hasCurrentCard) warnings.push("Sans carte de propriété, seules les clés non protégées peuvent être possibles.");
  if (config.need === "organigramme" && config.organigramCount > 50) warnings.push("La commande sera répartie en lots de 50 cylindres maximum.");
  const errorsForStep = step === 2
    ? errors.filter((error) => error.startsWith("La longueur"))
    : step === 6
      ? errors.filter((error) => error.startsWith("La gravure") || error.startsWith("Pour des clés"))
      : step === 7
        ? errors.filter((error) => error.startsWith("Pour des clés identiques") || error.startsWith("Indiquez"))
        : step === 8
          ? errors
          : [];
  const canAdd = errors.length === 0 && config.confirmedMeasurements;

  const setModel = (nextModel: ModelId) => {
    setConfig((current) => ({
      ...current,
      model: nextModel,
      protections: current.protections.filter((protection) => MODELS[nextModel].protections.includes(protection)),
      emergency: MODELS[nextModel].emergency && current.emergency,
      propertyCard: MODELS[nextModel].protections.includes("cle") && current.propertyCard,
    }));
  };

  const addConfiguration = () => {
    const details = [
      `A ${config.lengthA} mm / B ${config.interior === "rien" ? "sans côté intérieur" : `${config.lengthB} mm`}`,
      config.interior === "bouton" ? "bouton intérieur" : config.interior === "rien" ? "demi-cylindre" : "double entrée",
      `finition ${FINISHES.find((finish) => finish.value === config.finish)?.label}`,
      `${config.keys + config.extraKeys + (quantity > 1 ? 3 * (quantity - 1) : 0)} clés`,
      config.need === "meme" || config.sameKey === "cyl" ? "cylindres s’entrouvrants" : "",
      config.engraving ? `gravure ${config.engraving}` : "",
      config.specialType !== "suisse" && config.need === "special" ? `profil ${config.specialType}` : "",
    ].filter(Boolean).join(" · ");
    const priceNote = extraCharges.length ? `Suppléments à confirmer : ${extraCharges.join(", ")}.` : undefined;
    const lines: ConfiguredCartLine[] = [];
    const lineName = config.need === "ancien"
      ? `${model.name} – sur numéro`
      : config.need === "organigramme"
        ? `${model.name} – organigramme`
        : model.name;
    const now = Date.now();
    if (config.need === "organigramme") {
      let remaining = quantity;
      let part = 1;
      while (remaining > 0) {
        const lot = Math.min(50, remaining);
        lines.push({
          id: `custom-cylinder-${now}-${part}`,
          name: `${lineName} – lot ${part}`,
          price: model.price,
          quantity: lot,
          details,
          priceNote,
          delivery: `${minimumDays} à ${maximumDays} ${daySuffix}`,
        });
        remaining -= lot;
        part += 1;
      }
    } else {
      lines.push({
        id: `custom-cylinder-${now}`,
        name: lineName,
        price: model.price,
        quantity,
        details,
        priceNote,
        delivery: `${minimumDays} à ${maximumDays} ${daySuffix}`,
      });
    }
    onAddToCart(lines);
  };

  const renderActionBar = () => (
    <div className="xbar config-step-bar" role="region" aria-label="Prix et délai">
      <div>
        <div className="pr" aria-live="polite">{priceLabel}</div>
        <div className="dl">Délai : {minimumDays} à {maximumDays} {daySuffix}</div>
      </div>
      <div className="bt">
        <button className="xbtn alt" type="button" disabled={step === 0} onClick={() => setStep((current) => Math.max(0, current - 1))}>Précédent</button>
        {step === STEPS.length - 1
          ? <button className="xbtn" type="button" disabled={!canAdd} onClick={addConfiguration}>Ajouter au panier</button>
          : <button className="xbtn" type="button" onClick={() => setStep((current) => Math.min(STEPS.length - 1, current + 1))}>Suivant</button>}
      </div>
    </div>
  );

  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <>
            <h1 className="xq">1. Que voulez-vous faire ?</h1>
            <p className="xh">Choisissez ce qui ressemble le plus à votre besoin. Le prix et le délai s’actualisent en direct.</p>
            <div className="xrow">
              {NEEDS.map((need) => (
                <ChoiceCard
                  key={need.value}
                  icon={need.icon}
                  title={need.title}
                  description={need.description}
                  selected={config.need === need.value}
                  onClick={() => setConfig((current) => ({
                    ...current,
                    need: need.value,
                    sameKey: need.value === "meme" ? "cyl" : current.sameKey === "cyl" ? "non" : current.sameKey,
                    cylinderCount: need.value === "meme" ? Math.max(2, current.cylinderCount) : current.cylinderCount,
                  }))}
                />
              ))}
            </div>
            {renderActionBar()}
          </>
        );
      case 1:
        return (
          <>
            <h1 className="xq">2. Que voulez-vous de chaque côté de la porte ?</h1>
            <p className="xh">Le bouton permet de sortir sans clé, mais on le déconseille sur une porte vitrée.</p>
            <fieldset className="xg">
              <legend>Extérieur (côté A)</legend>
              <div className="xrow">
                {([
                  ["cle", "🔑", "Entrée de clé", false, ""],
                  ["bouton", "🔘", "Bouton", true, "Le bouton se place côté intérieur."],
                  ["rien", "⛔", "Rien", true, "Il faut une entrée de clé côté extérieur."],
                ] as const).map(([side, icon, label, disabled, reason]) => (
                  <ChoiceCard key={side} icon={icon} title={label} selected={config.exterior === side} disabled={disabled} reason={reason} onClick={() => setConfig((current) => ({ ...current, exterior: side }))} />
                ))}
              </div>
            </fieldset>
            <fieldset className="xg">
              <legend>Intérieur (côté B)</legend>
              <div className="xrow">
                {([
                  ["cle", "🔑", "Entrée de clé"],
                  ["bouton", "🔘", "Bouton"],
                  ["rien", "⛔", "Rien"],
                ] as const).map(([side, icon, label]) => (
                  <ChoiceCard key={side} icon={icon} title={label} selected={config.interior === side} onClick={() => setConfig((current) => ({ ...current, interior: side }))} />
                ))}
              </div>
            </fieldset>
            <label className="xinline"><input type="checkbox" checked={config.glassDoor} onChange={(event) => setConfig((current) => ({ ...current, glassDoor: event.target.checked }))} /> Ma porte est vitrée</label>
            {config.need === "special" && (
              <label className="xf">Type de cylindre spécial
                <select value={config.specialType} onChange={(event) => setConfig((current) => ({ ...current, specialType: event.target.value }))}>
                  <option value="suisse">Rond suisse</option><option value="ovale">Ovale</option><option value="batteuse">Batteuse de boîte aux lettres</option><option value="electronique">Électronique</option>
                </select>
              </label>
            )}
            {renderActionBar()}
          </>
        );
      case 2:
        return (
          <>
            <h1 className="xq">3. Quelle taille de chaque côté ?</h1>
            <p className="xh">Mesurez du centre de la vis de fixation jusqu’à chaque extrémité, par pas de 5 mm. Plage fabricant : 5 à 200 mm.</p>
            <CylinderDiagram lengthA={config.lengthA} lengthB={config.lengthB} interior={config.interior} />
            <div className="xf">
              <label>Côté extérieur A (mm)<input type="number" min={5} max={200} step={5} value={config.lengthA} onChange={(event) => setConfig((current) => ({ ...current, lengthA: Number(event.target.value) }))} /></label>
              {config.interior !== "rien" && <label>Côté intérieur B (mm)<input type="number" min={5} max={200} step={5} value={config.lengthB} onChange={(event) => setConfig((current) => ({ ...current, lengthB: Number(event.target.value) }))} /></label>}
            </div>
            <fieldset className="xg">
              <legend>Tailles courantes</legend>
              <div className="xrow">
                {STANDARD_SIZES.map(([a, b]) => (
                  <ChoiceCard key={`${a}x${b}`} icon="📏" title={`${a} × ${b} mm`} selected={config.lengthA === a && config.lengthB === b} onClick={() => setConfig((current) => ({ ...current, lengthA: a, lengthB: b }))} />
                ))}
              </div>
            </fieldset>
            {renderActionBar()}
          </>
        );
      case 3:
        return (
          <>
            <h1 className="xq">4. Quel niveau de protection ?</h1>
            <p className="xh">Plus le niveau monte, plus le cylindre résiste aux tentatives d’effraction. Choisissez selon la solidité de votre porte.</p>
            <div className="xrow">
              {[1, 2, 3, 4].map((level) => {
                const levelModel = LEVEL_MODELS[level];
                return (
                  <ChoiceCard
                    key={level}
                    icon={"🛡️".repeat(Math.min(level, 3))}
                    title={`Niveau ${level}`}
                    description={levelModel ? MODELS[levelModel].name : ""}
                    selected={levelModel === config.model}
                    disabled={!levelModel}
                    reason={levelModel ? undefined : "Aucun modèle disponible pour l’instant."}
                    onClick={() => levelModel && setModel(levelModel)}
                  />
                );
              })}
            </div>
            {renderActionBar()}
          </>
        );
      case 4:
        return (
          <>
            <h1 className="xq">5. Contre quoi voulez-vous vous protéger ?</h1>
            <p className="xh">Si le cylindre dépasse de la porte, choisissez aussi anti-casse et anti-arrachement.</p>
            <div className="xrow">
              {PROTECTIONS.map((protection) => {
                const available = model.protections.includes(protection.value);
                const selected = config.protections.includes(protection.value);
                return (
                  <ChoiceCard
                    key={protection.value}
                    icon={protection.icon}
                    title={protection.label}
                    selected={selected}
                    disabled={!available}
                    reason={available ? undefined : "Pas sur ce modèle."}
                    onClick={() => setConfig((current) => ({
                      ...current,
                      protections: selected
                        ? current.protections.filter((item) => item !== protection.value)
                        : [...current.protections, protection.value],
                    }))}
                  />
                );
              })}
            </div>
            {renderActionBar()}
          </>
        );
      case 5:
        return (
          <>
            <h1 className="xq">6. Des options pratiques ?</h1>
            <p className="xh">Débrayable : ouvre même si une clé est restée de l’autre côté.</p>
            <fieldset className="xg">
              <legend>Options</legend>
              <div className="xrow">
                <ChoiceCard icon="🔁" title="Débrayable" selected={config.emergency} disabled={!model.emergency} reason={model.emergency ? undefined : "Pas sur ce modèle."} onClick={() => setConfig((current) => ({ ...current, emergency: !current.emergency }))} />
                <ChoiceCard icon="↔️" title="Clé réversible" selected={config.reversible} onClick={() => setConfig((current) => ({ ...current, reversible: !current.reversible }))} />
                <ChoiceCard icon="🪪" title="Carte de propriété" selected={config.propertyCard} disabled={!model.protections.includes("cle")} reason={model.protections.includes("cle") ? undefined : "Ce modèle n’a pas de clé protégée."} onClick={() => setConfig((current) => ({ ...current, propertyCard: !current.propertyCard }))} />
              </div>
            </fieldset>
            <fieldset className="xg">
              <legend>Finition</legend>
              <div className="xrow">
                {FINISHES.map((finish) => (
                  <ChoiceCard key={finish.value} icon={finish.icon} title={finish.label} selected={config.finish === finish.value} onClick={() => setConfig((current) => ({ ...current, finish: finish.value }))} />
                ))}
              </div>
            </fieldset>
            {renderActionBar()}
          </>
        );
      case 6:
        return (
          <>
            <h1 className="xq">7. Combien de clés ?</h1>
            <p className="xh">Choisissez le nombre de clés de base, puis ajoutez-en ou faites-les graver (9 caractères maximum).</p>
            <fieldset className="xg">
              <legend>Clés de base</legend>
              <div className="xrow">
                {[3, 4, 5].map((count) => <ChoiceCard key={count} icon="🔑" title={`${count} clés`} selected={config.keys === count} onClick={() => setConfig((current) => ({ ...current, keys: count }))} />)}
              </div>
            </fieldset>
            <div className="xf">
              <label>Clés en plus<input type="number" min={0} max={50} value={config.extraKeys} onChange={(event) => setConfig((current) => ({ ...current, extraKeys: Math.max(0, Math.min(50, Number(event.target.value) || 0)) }))} /></label>
              <label>Gravure (9 caractères max.)<input type="text" maxLength={50} value={config.engraving} onChange={(event) => setConfig((current) => ({ ...current, engraving: event.target.value }))} aria-describedby="engraving-help" /></label>
            </div>
            <p id="engraving-help" className={config.engraving.length > 9 ? "xerr" : ""} role={config.engraving.length > 9 ? "alert" : undefined}>
              {config.engraving.length > 9 ? `La gravure est limitée à 9 caractères (${config.engraving.length}).` : "Supplément éventuel à confirmer."}
            </p>
            {renderActionBar()}
          </>
        );
      case 7:
        return (
          <>
            <h1 className="xq">8. Même clé ou commande spéciale ?</h1>
            {config.need === "ancien" ? (
              <>
                <p className="xh">Relevez les références gravées sur votre clé ou votre carte de propriété.</p>
                <div className="xf">
                  <label>Marque actuelle<input type="text" value={config.currentBrand} onChange={(event) => setConfig((current) => ({ ...current, currentBrand: event.target.value }))} /></label>
                  <label>Modèle (facultatif)<input type="text" value={config.currentModel} onChange={(event) => setConfig((current) => ({ ...current, currentModel: event.target.value }))} /></label>
                  <label>Numéro de clé / cylindre<input type="text" value={config.keyNumber} onChange={(event) => setConfig((current) => ({ ...current, keyNumber: event.target.value }))} /></label>
                </div>
                <label className="xinline"><input type="checkbox" checked={config.hasCurrentCard} onChange={(event) => setConfig((current) => ({ ...current, hasCurrentCard: event.target.checked }))} /> J’ai la carte de propriété</label>
              </>
            ) : config.need === "organigramme" ? (
              <>
                <p className="xh">Indiquez la taille de l’installation. Les commandes sont réparties en lots de 50 cylindres.</p>
                <label className="xf">Nombre de cylindres<input type="number" min={1} max={500} value={config.organigramCount} onChange={(event) => setConfig((current) => ({ ...current, organigramCount: Number(event.target.value) || 0 }))} /></label>
              </>
            ) : (
              <>
                <p className="xh">Une même clé peut ouvrir plusieurs cylindres compatibles.</p>
                <div className="xrow">
                  <ChoiceCard icon="🚪" title="Un seul cylindre" description="Une seule porte" selected={config.sameKey === "non" && config.need !== "meme"} disabled={config.need === "meme"} reason={config.need === "meme" ? "Cette demande nécessite plusieurs cylindres." : undefined} onClick={() => setConfig((current) => ({ ...current, sameKey: "non" }))} />
                  <ChoiceCard icon="🔑" title="Plusieurs cylindres, même clé" description="Cylindres s’entrouvrants" selected={config.sameKey === "cyl" || config.need === "meme"} onClick={() => setConfig((current) => ({ ...current, sameKey: "cyl", cylinderCount: Math.max(2, current.cylinderCount) }))} />
                  <ChoiceCard icon="🔒" title="Cylindre et cadenas" description="Même clé pour les deux" selected={config.sameKey === "cadenas"} onClick={() => setConfig((current) => ({ ...current, sameKey: "cadenas" }))} />
                </div>
                {(config.sameKey === "cyl" || config.need === "meme") && (
                  <label className="xf">Nombre de cylindres<input type="number" min={2} max={99} value={config.cylinderCount} onChange={(event) => setConfig((current) => ({ ...current, cylinderCount: Math.max(0, Math.min(99, Number(event.target.value) || 0)) }))} /></label>
                )}
              </>
            )}
            {renderActionBar()}
          </>
        );
      default:
        return (
          <>
            <h1 className="xq">9. Récapitulatif</h1>
            <p className="xh">Vérifiez les mesures et les options avant d’ajouter votre configuration au panier.</p>
            <ul className="xrec">
              <li><strong>Modèle :</strong> {model.name} · niveau {model.level}</li>
              <li><strong>Dimensions :</strong> A {config.lengthA} mm · B {config.interior === "rien" ? "aucun" : `${config.lengthB} mm`}</li>
              <li><strong>Finition :</strong> {FINISHES.find((finish) => finish.value === config.finish)?.label}</li>
              <li><strong>Clés :</strong> {config.keys + config.extraKeys + (quantity > 1 ? 3 * (quantity - 1) : 0)}</li>
              <li><strong>Quantité :</strong> {quantity}</li>
              {config.protections.length > 0 && <li><strong>Protections :</strong> {PROTECTIONS.filter((item) => config.protections.includes(item.value)).map((item) => item.label).join(", ")}</li>}
              {extraCharges.length > 0 && <li><strong>À confirmer :</strong> {extraCharges.join(", ")}</li>}
            </ul>
            <label className="xinline">
              <input type="checkbox" checked={config.confirmedMeasurements} onChange={(event) => setConfig((current) => ({ ...current, confirmedMeasurements: event.target.checked }))} />
              Je confirme avoir vérifié les mesures et les informations de configuration.
            </label>
            {renderActionBar()}
          </>
        );
    }
  };

  return (
    <>
      <nav className="xhome" aria-label="Retour à l’accueil">
        <Link href="/">⌂ Revenir à l’accueil</Link>
        <Link className="back" href="/catalogue/cylindres" scroll={false}>← Retour : Cylindres</Link>
      </nav>
      <main className="xpg cfg">
        <nav aria-label="Étapes de configuration">
          <ol className="xst">
            {STEPS.map((label, index) => (
              <li key={label} aria-current={index === step ? "step" : undefined} className={index < step ? "d" : undefined}>
                <button type="button" aria-label={`Étape ${index + 1} : ${label}`} disabled={index > step} onClick={() => setStep(index)}>{index + 1}</button>
                <span>{label}</span>
              </li>
            ))}
          </ol>
        </nav>
        {renderStep()}
        {errorsForStep.map((error) => <p className="xerr" role="alert" key={error}>{error}</p>)}
        {warnings.map((warning) => <p className="xwarn" key={warning}>{warning}</p>)}
      </main>
    </>
  );
}
