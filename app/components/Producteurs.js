"use client";

import { useState, useEffect, useRef } from "react";
import { useInView } from "framer-motion";
import Reveal from "./Reveal";

const etapes = [
  {
    label: "La parcelle de  DEMBO DIABANG",
    img: "/images/plan2030.jpg",
    texte:
    "Sur son hectare en Casamance, Dembo Diabang cultive le riz depuis l'enfance. Le paddy, comme les autres cultures qu'il fait pousser autour, nourrit d'abord le ménage : tout ou presque est autoconsommé. Mais l'érosion côtière et la salinisation des sols grignotent peu à peu ses terres, et sa production environ une tonne par an  ne suffit plus à couvrir les besoins de l'année.Ce qu'il demande avant tout ? De l'aide pour lutter contre l'érosion côtière et la salinisation qui menacent son champ."
  },

  {
    label: "Le kadiandou contre le tracteur",
    img: "/images/elhadj2.jpeg",
    texte:
    "Chez El Hadj Sagna, c'est une tradition : le riz pousse dans les rizières, les autres céréales et légumineuses à la maison ou aux alentours, pour limiter les dépenses du foyer. Sur ses deux hectares, il produit environ trois tonnes par an mais toujours à la main. « Jusqu'à présent, on utilise le kadiandou, pendant que les autres utilisent des tracteurs [...]. De ce fait, on produit moins », regrette-t-il. Faute de mieux, il continue de mixer riz local et riz importé pour compléter sa récolte. Ce qu'il demande ? Des tracteurs, pour produire davantage et pouvoir enfin vendre le surplus."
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
<p className="uppercase tracking-widest text-lg sm:text-xl md:text-2xl text-ocre font-sans font-bold mb-6 md:mb-8 leading-tight">
  {etape.label}
</p>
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