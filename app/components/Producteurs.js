"use client";

import { useState, useEffect, useRef } from "react";
import { useInView } from "framer-motion";

const etapes = [
  {
    label: "CASAMANCE · DEMBO DIABANG",
    img: "/images/plan2030.jpg",
    titre: "Dembo Diabang, un hectare en Casamance",
    texte:
      "En Casamance, Dembo Diabang cultive le riz depuis l'enfance. Passé par l'école coranique, monogame, il exploite environ un hectare — d'abord pour l'autoconsommation du ménage.",
  },
  {
    label: "LA PARCELLE DE DEMBO",
    img: "/images/riz.jpg",
    titre: "Une tonne par saison",
    texte:
      "Chaque saison, sa parcelle lui apporte environ une tonne de paddy. La structure sanitaire la plus proche est à moins d'un kilomètre. Dembo n'a jamais reçu de formation agricole.",
  },
  {
    label: "CASAMANCE · EL HADJ SAGNA",
    img: "/images/pluie.jpg",
    titre: "El Hadj Sagna, l'homme de la pluie",
    texte:
      "Toujours en Casamance, El Hadj Sagna cultive le riz depuis l'enfance. Niveau primaire, monogame, il exploite environ deux hectares de riz pluvial — là encore, pour l'autoconsommation.",
  },
  {
    label: "LA PARCELLE D'EL HADJ",
    img: "/images/plan2030.jpg",
    titre: "Trois tonnes, si le ciel suit",
    texte:
      "Une activité saisonnière, qui dépend largement de la pluviométrie : environ trois tonnes par saison. Lui non plus n'a pas eu accès à une formation agricole. Deux profils similaires, un échantillon parmi tant d'autres agriculteurs — mais une production bien moindre pour nourrir tout un village... Alors, qu'en est-il pour notre Sénégal ?",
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
