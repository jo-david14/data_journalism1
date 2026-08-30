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

export default function Constat() {
  return (
    <section className="max-w-4xl mx-auto px-6 py-8 md:py-10">
      <Reveal>
       
        <h2 className="text-3xl md:text-4xl font-serif font-bold mb-8 leading-snug">
          Le riz, roi de la table sénégalaise
        </h2>

        <p className="text-xl leading-relaxed mb-6 font-sans text-ink/90">
       Difficile d’imaginer un « Thiébou dieune » sans riz. Le plat national, fierté de toutes les tables, dit à lui seul l’attachement du pays à cette céréale : chaque Sénégalais en consomme en moyenne 90 kg par an, selon la FAO. Et cette demande ne cesse de grimper, portée par une population qui croît de 2,91 % chaque année. Nourrir tout ce monde n’est pas qu’une affaire de producteurs. Cela concerne aussi les consommateurs, les commerçants, les instances de régulation : toute une chaîne qui doit suivre le rythme. Or en 2023, la production locale ne couvrait que 52 % des besoins nationaux, selon la DAPSA. Le reste, il a fallu l’importer. Une dépendance que le Sénégal veut justement inverser. Les chiffres de l’ANSD racontent une histoire heurtée. 
        </p>

        <p className="text-xl leading-relaxed mb-12 font-sans text-ink/90">
          En 2016, le pays récolte environ 946 000 tonnes de riz paddy sur la periode hivernale. Sept ans plus tard, en 2023, la production culmine à 1,53 million de tonnes : un record. Puis c’est la chute, brutale : à peine 946 000 tonnes en 2024, un niveau presque identique en 2025. Sur l’ensemble de la décennie, la tendance reste positive. Mais la trajectoire, elle, ressemble à des montagnes russes, otage des saisons et des aléas climatiques.
        </p>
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
          Production nationale hivernale de riz paddy, en milliers de tonnes.
          Source : ANSD.
        </p>
        </div>
      </Reveal>

      <Question>
        Reste une question : quand la production grimpe, d’où vient cette hausse ? De nouvelles terres cultivées, ou de meilleurs rendements ?
      </Question>
    </section>
  );
}