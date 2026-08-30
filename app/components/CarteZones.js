"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import Reveal from "./Reveal";

const MapContainer = dynamic(
  () => import("react-leaflet").then((m) => m.MapContainer),
  { ssr: false }
);
const GeoJSON = dynamic(
  () => import("react-leaflet").then((m) => m.GeoJSON),
  { ssr: false }
);

const COULEUR_HORS_ZONE = "#e3ded6";

// Palette éditoriale douce : une teinte par zone agroécologique
const COULEURS_ZONES = {
  "Vallée du fleuve": [47, 77, 58], // vert profond
  Casamance: [181, 101, 47], // terre ocre
  "Bassin Arachidier": [122, 80, 128], // mauve discret
  "Zone des Niayes": [79, 111, 90], // vert-gris
  "Autre zone": [150, 140, 120], // beige-gris
};

function couleurProduction(feature) {
  const props = feature.properties;
  const valeur = props.production_tonnes;
  if (valeur === null || valeur === undefined) return COULEUR_HORS_ZONE;
  const base = COULEURS_ZONES[props.zone] || COULEURS_ZONES["Autre zone"];
  // intensité modulée par la production : 35% -> 85% de la teinte
  const ratio = Math.sqrt(valeur) / Math.sqrt(479132);
  const alpha = 0.35 + 0.5 * ratio;
  return `rgba(${base[0]},${base[1]},${base[2]},${alpha.toFixed(2)})`;
}

export default function CarteZones() {
  const [zoneActive, setZoneActive] = useState(null);
  const [departements, setDepartements] = useState(null);
  const [zones, setZones] = useState(null);


  useEffect(() => {
    fetch("/data/senegal-departements.geojson")
      .then((res) => res.json())
      .then((data) => setDepartements(data));
    fetch("/data/senegal-zones.geojson")
      .then((res) => res.json())
      .then((data) => setZones(data));
  }, []);

  const styleDepartement = (feature) => ({
    fillColor: couleurProduction(feature),
    weight: 1,
    color: "#faf8f5",
    fillOpacity: 0.9,
  });

  const onEachDepartement = (feature, layer) => {
    layer.on({
      mouseover: () => setZoneActive(feature.properties),
      mouseout: () => setZoneActive(null),
    });

    layer.bindTooltip(feature.properties.departement, {
      direction: "center",
      className: "dept-label",
      sticky: true,
    });
  };

  const styleZoneLabel = () => ({
    fillOpacity: 0,
    weight: 0,
    opacity: 0,
  });

  const onEachZone = (feature, layer) => {
    layer.bindTooltip(feature.properties.zone, {
      permanent: true,
      direction: "center",
      className: "zone-label",
    });
  };

  return (
    <section className="py-8 md:py-10">
      <Reveal>
        <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-serif font-bold mb-8 leading-snug">
          Trois terroirs pour un même riz
        </h2>
        <p className="text-xl leading-relaxed mb-12 font-sans text-ink/90">
          Mais où poussent donc ces rizières ? La production, loin d&apos;être
          uniforme, se concentre dans trois zones agroécologiques. Le long du
          fleuve Sénégal, le fleuve prend le relais d&apos;une pluie plus rare
          et permet l&apos;irrigation. En Casamance, région la plus humide du
          pays, c&apos;est le riz pluvial qui domine. Le bassin arachidier
          complète ce trio. Partout ailleurs, la production reste marginale : à
          peine 1,84 % du total en 2025.
        </p>
        </div>
      </Reveal>

      <Reveal delay={0.05}>
        <div className="max-w-4xl mx-auto px-6">
        <p className="text-xl leading-relaxed mb-8 font-sans text-ink/90">
          Vallée du fleuve, Casamance, bassin arachidier : ces terres rizicoles
          sont aussi, historiquement, celles où les services publics arrivent
          en dernier. Depuis 2020, l&apos;État tente de resserrer cet écart.
        </p>
        <p className="uppercase tracking-widest text-xs text-green font-sans mb-3">
          Sur le front de la santé
        </p>
        <p className="text-xl leading-relaxed mb-8 font-sans text-ink/90">
          En Casamance, les infirmiers d’État bondissent de 70,73 %, passant de 164 en 2016 à 280 en 2022. Le nombre de gynécologues grimpe de 3 à 10, tandis que les postes de santé progressent de 20,79 %.
        </p>

        <p className="uppercase tracking-widest text-xs text-green font-sans mb-3">
          L&apos;eau, plus proche des foyers
        </p>
        <p className="text-xl leading-relaxed mb-8 font-sans text-ink/90">
          En milieu rural, les robinets publics (de 20,2&nbsp;% à 8,8&nbsp;%)
          et les puits non protégés (de 21,9&nbsp;% à 15,4&nbsp;%) reculent,
          au profit des robinets installés directement dans les logements, qui
          grimpent de 34,8&nbsp;% à 59,2&nbsp;%.
        </p>

        <p className="uppercase tracking-widest text-xs text-green font-sans mb-3">
          La lumière arrive dans les rizières
        </p>
        <p className="text-xl leading-relaxed font-sans text-ink/90">
          Le taux d&apos;électrification rural a plus que doublé entre 2016 et
          2023, pour atteindre 65,58&nbsp;%.
        </p>
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="max-w-5xl mx-auto px-6">
        <div className="relative bg-white border border-line rounded-2xl shadow-sm overflow-hidden">
          {departements && zones && (
            <MapContainer
              center={[14.4, -14.5]}
              zoom={7}
              scrollWheelZoom={false}
              style={{ height: "560px", width: "100%", background: "#EAE9E9" }}
              attributionControl={false}
            >
              <GeoJSON
                data={departements}
                style={styleDepartement}
                onEachFeature={onEachDepartement}
              />
              <GeoJSON
                data={zones}
                style={styleZoneLabel}
                onEachFeature={onEachZone}
                interactive={false}
              />
            </MapContainer>
          )}

          <div className="absolute bottom-4 left-4 bg-white/95 rounded-md px-4 py-3 shadow-sm font-sans text-sm min-w-[200px] pointer-events-none z-[1000]">
            {zoneActive ? (
              <>
                <p className="font-semibold text-ink">
                  {zoneActive.departement}
                </p>
                <p className="text-ink/70">{zoneActive.zone}</p>
                <p className="text-ink/70">
                  {zoneActive.production_tonnes !== null
                    ? `${zoneActive.production_tonnes.toLocaleString(
                        "fr-FR"
                      )} tonnes (2025, zone)`
                    : "Zone non rizicole"}
                </p>
              </>
            ) : (
              <p className="text-ink/50">Survolez un département</p>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-2 mt-4">
          {Object.entries(COULEURS_ZONES).map(([zone, rgb]) => (
            <span
              key={zone}
              className="font-sans text-sm text-ink/70 flex items-center gap-2"
            >
              <span
                className="w-3.5 h-3.5 rounded-sm inline-block"
                style={{ backgroundColor: `rgb(${rgb.join(",")})` }}
              />
              {zone}
            </span>
          ))}
        </div>

        <p className="font-sans text-xs text-ink/40 mt-3">
          Production régionale de riz, 2025, agrégée par zone
          agroécologique. L'intensité de la teinte reflète le volume produit.
          Contours départementaux affichés à titre indicatif.
          Source : ANSD.
        </p>
        </div>
      </Reveal>
    </section>
  );
}