"use client";

import dynamic from "next/dynamic";
import Reveal from "./Reveal";
import Question from "./Question";

const Plot = dynamic(() => import("react-plotly.js"), { ssr: false });

const annees = [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023];

const rendementBrut = [3331, 3298, 3668, 3344, 3343, 3469, 3784, 3835];
const superficieBrute = [283894, 307459, 315217, 345596, 403727, 388087, 372413, 398151];

const rendementIndexe = rendementBrut.map(
  (v) => (v / rendementBrut[0]) * 100
);
const superficieIndexee = superficieBrute.map(
  (v) => (v / superficieBrute[0]) * 100
);

export default function SuperficieRendement() {
  return (
    <section className="py-8 md:py-10">
      <Reveal>
        <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-serif font-bold mb-8 leading-snug">
          Plus de terres cultivées... plus de rendement ?
        </h2>
        <p className="text-xl leading-relaxed mb-12 font-sans text-ink/90">
          Selon l'ANSD, l'agriculture s'appuie encore sur une croissance extensive : la superficie cultivée progresse de 4,95 % par an en moyenne (de 283 894 à 398 151 hectares entre 2016 et 2023), s'accroissant bien plus vite que les rendements. Cette dépendance à l'extension continue des terres montre ses limites face à la pression démographique, qui exige aujourd'hui des techniques plus innovantes pour produire davantage sur une même surface.
        </p>
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="max-w-5xl mx-auto px-6">
        <div className="bg-white border border-line rounded-2xl p-4 md:p-6 shadow-sm">
          <Plot
            data={[
              {
                x: annees,
                y: superficieIndexee,
                type: "scatter",
                mode: "lines+markers",
                name: "Superficie",
                line: { color: "#b5652f", width: 3 },
                marker: { color: "#b5652f", size: 6 },
                hovertemplate: "Superficie %{x} : %{y:.0f}<extra></extra>",
              },
              {
                x: annees,
                y: rendementIndexe,
                type: "scatter",
                mode: "lines+markers",
                name: "Rendement",
                line: { color: "#2f4d3a", width: 3 },
                marker: { color: "#2f4d3a", size: 6 },
                hovertemplate: "Rendement %{x} : %{y:.0f}<extra></extra>",
              },
            ]}
            layout={{
              autosize: true,
              showlegend: true,
              height: 560,
              margin: { l: 50, r: 20, t: 20, b: 40 },
              font: { family: "Times New Roman, Times, serif", color: "#2b2926" },
              legend: {
                orientation: "h",
                y: -0.2,
              },
              xaxis: {
                dtick: 1,
                showgrid: false,
                showline: true,
                linecolor: "#222222",
                linewidth: 1,
              },
              yaxis: {
                title: "Indice (2016 = 100)",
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
          Rendement et superficie exprimés en indice, base 100 en 2016.
          Source : ANSD.
        </p>
        </div>
      </Reveal>

      <div className="max-w-4xl mx-auto px-6">
        <Question>
          Mais ces terres et cette production, où se trouvent-elles donc sur
          le territoire ?
        </Question>
      </div>
    </section>
  );
}