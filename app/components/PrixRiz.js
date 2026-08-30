"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Reveal from "./Reveal";

const Plot = dynamic(() => import("react-plotly.js"), { ssr: false });

const trimestres = ['2016T1', '2016T2', '2016T3', '2016T4', '2017T1', '2017T2', '2017T3', '2017T4', '2018T1', '2018T2', '2018T3', '2018T4', '2019T1', '2019T2', '2019T3', '2019T4', '2020T1', '2020T2', '2020T3', '2020T4', '2021T1', '2021T2', '2021T3', '2021T4', '2022T1', '2022T2', '2022T3', '2022T4', '2023T1', '2023T2', '2023T3', '2023T4', '2024T1', '2024T2', '2024T3', '2024T4', '2025T1', '2025T2', '2025T3'];

const series = {
  ordinaire: {
    label: "Riz importé ordinaire",
    color: "#2A9D8F",
    values: [274.1, 270.9, 274.0, 276.9, 282.9, 284.9, 287.4, 290.9, 290.3, 289.7, 293.3, 293.7, 295.2, 299.6, 297.9, 300.6, 316.4, 326.5, 319.0, 322.6, 318.2, 315.5, 331.7, 332.2, 335.5, 333.6, 361.5, 363.5, 349.2, 351.9, 353.1, 351.1, 414.3, 440.6, 428.0, 419.3, 419.0, 385.1, 366.2],
  },
  parfume: {
    label: "Riz importé parfumé",
    color: "#E9C46A",
    values: [399.9, 398.6, 390.4, 384.3, 393.5, 400.2, 395.0, 391.8, 390.6, 391.4, 387.7, 386.2, 412.5, 420.0, 428.5, 430.8, 436.6, 450.8, 456.8, 462.0, 442.7, 444.1, 449.3, 454.8, 462.8, 467.0, 485.0, 505.4, 507.9, 515.3, 513.5, 503.7, 530.0, 555.1, 541.9, 548.6, 555.7, 542.0, 544.6],
  },
  local: {
    label: "Riz local décortiqué",
    color: "#E76F51",
    values: [273.1, 275.0, 276.8, 262.8, 264.4, 277.9, 272.7, 286.0, 305.8, 285.7, 288.9, 292.6, 294.0, 299.5, 309.9, 311.1, 305.6, 319.5, 303.6, 308.4, 321.6, 309.3, 313.5, 322.9, 332.8, 360.5, 389.5, 407.9, 401.5, 403.6, 407.0, 409.8, 429.7, 455.8, 453.9, 452.1, 447.5, 436.3, 426.0],
  },
};

export default function PrixRiz() {
  const [selection, setSelection] = useState(["ordinaire", "parfume", "local"]);

  const toggle = (key) => {
    setSelection((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const data = selection.map((key) => ({
    x: trimestres,
    y: series[key].values,
    type: "scatter",
    mode: "lines",
    name: series[key].label,
    line: { color: series[key].color, width: 2.5 },
    hovertemplate: `${series[key].label}  %{x} : %{y:.0f} FCFA/kg<extra></extra>`,
  }));

  return (
    <section className="py-8 md:py-10">
      <Reveal>
        <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-serif font-bold mb-8 leading-snug">
          Le cœur (et le porte-monnaie) des consommateurs balancent
        </h2>
        <p className="text-xl leading-relaxed mb-10 font-sans text-ink/90">
       Produire davantage, c’est bien. Mais ce riz trouvera-t-il preneur face à l’importé ? Consommer local, c’est aussi un acte de souveraineté, une ambition que la réalité des prix vient compliquer. Depuis 2022, le riz local coûte plus cher que le riz importé ordinaire. Depuis 2016 déjà, les prix au détail grimpent pour les trois catégories de riz, importé ordinaire, importé parfumé et local, sous l’effet de crises à répétition : inondations et sécheresse au Sénégal, Covid-19, guerre en Ukraine et Moyen-Orient à l’international. Sur toute la période, c’est toutefois le riz parfumé importé qui reste le plus cher des trois. Au-delà du porte-monnaie, il y a aussi une question de goût. Et sur ce terrain, l’importé garde une longueur d’avance. «&nbsp;Le riz importé parfumé est plus intéressant à cuisiner&nbsp;», confie Salamata Sy, banquière.
        </p>
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="max-w-5xl mx-auto px-6">
        <div className="flex flex-wrap gap-2 mb-6">
          {Object.entries(series).map(([key, s]) => (
            <button
              key={key}
              onClick={() => toggle(key)}
              className={`px-4 py-2 rounded-full text-sm font-sans border transition-colors ${
                selection.includes(key)
                  ? "text-white border-transparent"
                  : "text-ink/50 border-line bg-white"
              }`}
              style={
                selection.includes(key)
                  ? { backgroundColor: s.color }
                  : {}
              }
            >
              {s.label}
            </button>
          ))}
        </div>

        <div className="bg-white border border-line rounded-2xl p-4 md:p-6 shadow-sm">
          <Plot
            data={data}
            layout={{
              autosize: true,
              showlegend: true,
              height: 560,
              margin: { l: 55, r: 20, t: 20, b: 40 },
              font: { family: "Times New Roman, Times, serif", color: "#2b2926" },
              legend: { orientation: "h", y: -0.25 },
              xaxis: {
                showgrid: false,
                showline: true,
                linecolor: "#222222",
                linewidth: 1,
                tickangle: -45,
                dtick: 4,
              },
              yaxis: {
                title: "FCFA / kg",
                gridcolor: "#D9D9D9",
                gridwidth: 1,
              },
              plot_bgcolor: "#EAE9E9",
              paper_bgcolor: "rgba(0,0,0,0)",
            }}
            config={{ displayModeBar: false, responsive: true }}
            style={{ width: "100%" }}
          />
        </div>
        <p className="font-sans text-xs text-ink/40 mt-4">
          Prix moyens trimestriels au détail, en FCFA/kg. Cliquez sur les
          boutons pour afficher ou masquer une variété. Source : ANSD.
        </p>
        </div>
      </Reveal>
    </section>
  );
}