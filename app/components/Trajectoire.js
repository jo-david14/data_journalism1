"use client";

import dynamic from "next/dynamic";
import Reveal from "./Reveal";
import Question from "./Question";

const Plot = dynamic(() => import("react-plotly.js"), { ssr: false });

const annees = [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025];
const production = [
  945617,
  1014053,
  1156307,
  1155730,
  1349723,
  1346146,
  1409120,
  1526747,
  946209,
  951671,
];

const productionMilliers = production.map((v) => +(v / 1000).toFixed(1));

export default function Trajectoire() {
  return (
    <section className="py-8 md:py-10">
      <Reveal>
        <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-serif font-bold mb-8 leading-snug">
          Une production de paddy en dents de scie
        </h2>
        <p className="text-xl leading-relaxed mb-12 font-sans text-ink/90">

          Bond en arrière de 8 ans : la production de riz paddy en 2024 est pratiquement identique à celle de 2016.

Les progrès réalisés au cours des quatre premières années, culminant à 1,53 million de tonnes en 2023, se sont malheureusement érodés en 2024, avant une légère remontée en 2025. Une croissance moyenne réelle sur la décennie, mais une trajectoire instable, à la merci des saisons et des revers climatiques.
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
                y: productionMilliers,
                type: "scatter",
                mode: "lines+markers",
                name: "Production de paddy",
                fill: "tozeroy",
                line: { color: "#2f4d3a", width: 3 },
                marker: { color: "#2f4d3a", size: 7 },
                fillcolor: "rgba(47, 77, 58, 0.08)",
                hovertemplate: "Production %{x} : %{y:,.0f} milliers de t<extra></extra>",
              },
            ]}
            layout={{
              autosize: true,
              showlegend: false,
              height: 560,
              margin: { l: 50, r: 20, t: 20, b: 40 },
              font: { family: "Times New Roman, Times, serif", color: "#2b2926" },
              xaxis: {
                dtick: 1,
                showgrid: false,
                showline: true,
                linecolor: "#222222",
                linewidth: 1,
              },
              yaxis: {
                title: "Production (milliers de tonnes)",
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
          Production nationale de riz paddy, en milliers de tonnes.
          Source : ANSD.
        </p>
        </div>
      </Reveal>

      <div className="max-w-4xl mx-auto px-6">
        <Question>
          Quand la production grimpe, d&apos;où vient cette hausse : de terres
          cultivées toujours plus nombreuses, ou d&apos;un rendement plus élevé
          sur les parcelles existantes ?
        </Question>
      </div>
    </section>
  );
}