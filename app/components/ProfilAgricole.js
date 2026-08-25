"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import Reveal from "./Reveal";

const Plot = dynamic(() => import("react-plotly.js"), { ssr: false });

const annees = [2017, 2018, 2019, 2020, 2021, 2022, 2024];
const masculin = [91.7, 89.3, 89.5, 88.6, 88.7, 88.9, 88.0];
const feminin = [8.3, 10.7, 10.5, 11.4, 11.3, 11.1, 12.0];

const moins35 = [6.5, 8.6, 8.9, 7.2, 6.0, 5.2, 6.2];
const de35a64 = [71.5, 67.3, 69.6, 68.9, 69.6, 69.0, 72.0];
const plus64 = [22.0, 24.1, 21.5, 23.9, 24.4, 25.9, 21.8];

const categories = [
  "Sans éducation formelle",
  "Élémentaire ou moyen",
  "Secondaire ou supérieur",
  "Alphabétisation",
  "Formation en agriculture",
  "Formation en élevage",
];
const chefs = [62.8, 30.1, 7.1, 44.4, 6.3, 6.0];
const membres = [50.1, 41.4, 8.5, 45.3, 2.6, 2.5];

const commonLayout = {
  autosize: true,
  showlegend: true,
  height: 600,
  font: { family: "Times New Roman, Times, serif", color: "#222222", size: 13 },
  legend: { orientation: "h", y: -0.18, x: 0.5, xanchor: "center" },
  plot_bgcolor: "#EAE9E9",
  paper_bgcolor: "rgba(0,0,0,0)",
  bargap: 0.35,
};

const axeXVertical = {
  type: "category",
  showgrid: false,
  showline: true,
  linecolor: "#222222",
  linewidth: 1,
  ticks: "",
};

const axeYVertical = {
  ticksuffix: "%",
  range: [0, 100],
  dtick: 25,
  gridcolor: "#D9D9D9",
  gridwidth: 1,
  showline: false,
  zeroline: false,
};

const texteDansBarre = {
  texttemplate: "%{value:.1f}",
  textposition: "inside",
  insidetextanchor: "middle",
  textfont: { family: "Times New Roman, Times, serif", size: 12, color: "#ffffff" },
  cliponaxis: false,
};

const slides = [
  {
    titre: "Répartition par genre des chefs de ménage agricoles",
    plot: (
      <Plot
        data={[
          {
            x: annees,
            y: masculin,
            type: "bar",
            name: "Hommes",
            marker: { color: "#2f4d3a", line: { width: 0 } },
            text: masculin,
            ...texteDansBarre,
            hovertemplate: "%{x}  Hommes : %{y:.1f}%<extra></extra>",
          },
          {
            x: annees,
            y: feminin,
            type: "bar",
            name: "Femmes",
            marker: { color: "#b5652f", line: { width: 0 } },
            text: feminin,
            ...texteDansBarre,
            hovertemplate: "%{x}  Femmes : %{y:.1f}%<extra></extra>",
          },
        ]}
        layout={{
          ...commonLayout,
          barmode: "stack",
          margin: { l: 45, r: 20, t: 20, b: 60 },
          xaxis: axeXVertical,
          yaxis: axeYVertical,
        }}
        config={{ displayModeBar: false, responsive: true }}
        style={{ width: "100%" }}
      />
    ),
  },
  {
    titre: "Répartition par âge des chefs de ménage agricoles",
    plot: (
      <Plot
        data={[
          {
            x: annees,
            y: moins35,
            type: "bar",
            name: "Moins de 35 ans",
            marker: { color: "#d99a5b", line: { width: 0 } },
            text: moins35,
            ...texteDansBarre,
            hovertemplate: "%{x}  Moins de 35 ans : %{y:.1f}%<extra></extra>",
          },
          {
            x: annees,
            y: de35a64,
            type: "bar",
            name: "35 à 64 ans",
            marker: { color: "#4f6f5a", line: { width: 0 } },
            text: de35a64,
            ...texteDansBarre,
            hovertemplate: "%{x}  35-64 ans : %{y:.1f}%<extra></extra>",
          },
          {
            x: annees,
            y: plus64,
            type: "bar",
            name: "Plus de 64 ans",
            marker: { color: "#2f4d3a", line: { width: 0 } },
            text: plus64,
            ...texteDansBarre,
            hovertemplate: "%{x}  Plus de 64 ans : %{y:.1f}%<extra></extra>",
          },
        ]}
        layout={{
          ...commonLayout,
          barmode: "stack",
          margin: { l: 45, r: 20, t: 20, b: 60 },
          xaxis: axeXVertical,
          yaxis: axeYVertical,
        }}
        config={{ displayModeBar: false, responsive: true }}
        style={{ width: "100%" }}
      />
    ),
  },
  {
    titre: "Éducation et formation  chefs de ménage vs membres (2024)",
    plot: (
      <Plot
        data={[
          {
            y: categories,
            x: chefs,
            type: "bar",
            orientation: "h",
            name: "Chefs de ménage",
            marker: { color: "#2f4d3a", line: { width: 0 } },
            text: chefs,
            texttemplate: "%{value:.1f}",
            textposition: "inside",
            textfont: { family: "Times New Roman, Times, serif", size: 12, color: "#ffffff" },
            hovertemplate: "%{y}  Chefs : %{x:.1f}%<extra></extra>",
          },
          {
            y: categories,
            x: membres,
            type: "bar",
            orientation: "h",
            name: "Membres du ménage",
            marker: { color: "#d99a5b", line: { width: 0 } },
            text: membres,
            texttemplate: "%{value:.1f}",
            textposition: "inside",
            textfont: { family: "Times New Roman, Times, serif", size: 12, color: "#ffffff" },
            hovertemplate: "%{y}  Membres : %{x:.1f}%<extra></extra>",
          },
        ]}
        layout={{
          ...commonLayout,
          barmode: "group",
          margin: { l: 20, r: 20, t: 20, b: 60 },
          xaxis: { ticksuffix: "%", gridcolor: "#D9D9D9", gridwidth: 1, showline: true, linecolor: "#222222", linewidth: 1, zeroline: false },
          yaxis: { showgrid: false, automargin: true },
        }}
        config={{ displayModeBar: false, responsive: true }}
        style={{ width: "100%" }}
      />
    ),
  },
];

export default function ProfilAgricole() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const goTo = (newIndex, dir) => {
    setDirection(dir);
    setIndex((newIndex + slides.length) % slides.length);
  };

  return (
    <section className="py-8 md:py-10">
      <Reveal>
        <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-serif font-bold mb-8 leading-snug">
          Qui porte l&apos;agriculture sénégalaise ? 
        </h2>
        <p className="text-xl leading-relaxed mb-6 font-sans text-ink/90">
          À défaut de données strictement rizicoles, les statistiques des ménages
          agricoles issues de la matrice des indicateurs de l'ANSD dessinent un
          portrait préoccupant : les moins de 35 ans sont rarement chefs de
          ménage. C'est compréhensible, puisque dans la société sénégalaise,
          l'autorité du ménage revient le plus souvent aux aînés.
        </p>
        <p className="text-xl leading-relaxed mb-12 font-sans text-ink/90">
          Sur 860 768 chefs de ménage agricoles en 2024, la part des femmes progresse
          lentement (8,3% en 2017, 12% en 2024), signe d'une contribution
          grandissante à la lutte contre la dépendance alimentaire. Mais dans un
          contexte agricole mondial marqué par l'agritech et l'agriculture de
          précision, la formation reste rare : 6,3% seulement ont été formés en
          agriculture, 7,1% ont atteint le secondaire ou le supérieur.
        </p>
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="max-w-5xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-4">
          <button
            onClick={() => goTo(index - 1, -1)}
            aria-label="Précédent"
            className="w-10 h-10 rounded-full border border-line flex items-center justify-center hover:bg-line/40 transition-colors font-sans text-ink"
          >
            ←
          </button>
          <button
            onClick={() => goTo(index + 1, 1)}
            aria-label="Suivant"
            className="w-10 h-10 rounded-full border border-line flex items-center justify-center hover:bg-line/40 transition-colors font-sans text-ink"
          >
            →
          </button>
          <span className="font-sans text-sm text-ink/50">
            {index + 1} / {slides.length}
          </span>
          <span className="font-sans text-sm text-ink/70 ml-2">
            {slides[index].titre}
          </span>
        </div>

        <div className="bg-white border border-line rounded-2xl p-4 md:p-6 shadow-sm overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={index}
              custom={direction}
              initial={{ opacity: 0, x: direction > 0 ? 40 : -40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction > 0 ? -40 : 40 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              {slides[index].plot}
            </motion.div>
          </AnimatePresence>
        </div>

        <p className="font-sans text-xs text-ink/40 mt-4">
          Données sur l&apos;ensemble des ménages agricoles (non spécifiques à
          la riziculture). Source : ANSD.
        </p>
        </div>
      </Reveal>
    </section>
  );
}