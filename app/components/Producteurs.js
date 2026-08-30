"use client";

import { useState, useEffect, useRef } from "react";
import { useInView } from "framer-motion";
import Reveal from "./Reveal";

const etapes = [
  {
    label: "CASAMANCE · DEMBO DIABANG",
    img: "/images/riz.jpg",
    titre: "Dembo Diabang, un hectare en Casamance",
    texte:
      "En Casamance, Dembo Diabang cultive le riz depuis l'enfance. Sur son hectare, le paddy nourrit d'abord le ménage. Et comme le riz, les autres cultures servent à soutenir les dépenses : tout ou presque est autoconsommé.",
  },
  {
    label: "LA PARCELLE DE DEMBO",
    img: "/images/erosion.png",
    titre: "Une tonne par saison, une terre qui recule",
    texte:
      "Chaque saison, sa parcelle lui apporte environ une tonne de paddy. Mais les hectares se font plus rares : « on a de moins en moins d'hectares à cause de l'érosion côtière et de la salinisation des sols ». Ce qu'il demande : de l'aide pour lutter contre l'érosion et le sel.",
  },
  {
    label: "CASAMANCE · EL HADJ SAGNA",
    img: "/images/elhadj.jpeg",
    titre: "El Hadj Sagna, l'homme de la pluie",
    texte:
    "Toujours en Casamance, El Hadj Sagna poursuit la tradition : « le riz dans les rizières, les autres céréales et légumineuses à la maison ou dans les parages, pour diminuer les dépenses ». Sur ses deux hectares de riz pluvial, il récolte environ trois tonnes par saison, si la pluie suit, là encore pour l'autoconsommation."
  },
  {
    label: "LA PARCELLE D'EL HADJ",
    img: "/images/elhadj2.jpeg",
    titre: "Le kadiandou contre le tracteur",
    texte:
    "Mais « jusqu'à présent, on utilise le kadiandou, pendant que les autres utilisent des tracteurs. De ce fait, on produit moins ». Il faut donc continuer à mixer riz local et riz importé. Ce qu'il demande ? Des tracteurs, pour produire plus et vendre le reste.",
  },
];

function Etape({ etape, actif, onClick, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: "-45% 0px -45% 0px" });

  useEffect(() => {
    if (inView) onClick(index);
  }, [inView, index, onClick]);

  return (
    <div
      ref={ref}
      onClick={() => onClick(index)}
      className={`min-h-[70vh] md:min-h-[90vh] py-14 md:py-24 flex flex-col justify-center cursor-pointer transition-opacity duration-500 ${
        actif ? "opacity-100" : "opacity-20"
      }`}
    >
      <p className="uppercase tracking-widest text-sm text-ocre font-sans font-bold mb-6">
        {etape.label}
      </p>

      {etape.titre && (
        <h3 className="text-3xl sm:text-4xl md:text-6xl font-serif font-bold text-ink mb-6 md:mb-8 leading-tight">
          {etape.titre}
        </h3>
      )}

      <p className="text-lg sm:text-xl md:text-2xl leading-relaxed font-sans text-ink/85 max-w-xl">
        {etape.texte}
      </p>
    </div>
  );
}

export default function Producteurs() {
  const [actif, setActif] = useState(0);

  return (
    <section className="bg-[#EAE9E9] text-ink py-8 md:py-10">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <div className="text-center mb-14 md:mb-20">
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-ink leading-snug">
              À la rencontre de nos deux
              <br className="hidden md:block" /> agriculteurs casamancais
            </h2>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-[0.9fr_1.1fr] gap-10 relative">
          <div className="pb-[20vh]">
            {etapes.map((etape, i) => (
              <Etape
                key={i}
                etape={etape}
                actif={actif === i}
                onClick={setActif}
                index={i}
              />
            ))}
          </div>

          <div className="hidden md:block sticky top-[10vh] h-[80vh] self-start">
            <img
              key={actif}
              src={etapes[actif].img}
              alt={etapes[actif].label}
              className="w-full h-full object-cover shadow-md"
              style={{
                animation: "fadeInProducteur 0.8s cubic-bezier(0.25,1,0.5,1) forwards",
              }}
            />
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeInProducteur {
          from { opacity: 0; transform: scale(1.02); }
          to { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </section>
  );
}
