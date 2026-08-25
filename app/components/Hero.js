"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

const slides = [

  {
    img: "/images/choc.jpeg",
    kicker: "Russie 2021",
    titre: "Le choc des prix des céréales",
    sousTitre:
      "La guerre en Ukraine a fait flamber les prix mondiaux des céréales. Le Sénégal, qui importe une grande partie de son riz, a vu ses factures s'alourdir et ses marchés se tendre.",
    carteTitre: "Le riz, une vitalité nationale",
    carteTexte:
      "Président en exercice de l'Union africaine à l'époque, Macky Sall se rend en Russie pour plaider contre la hausse des prix des céréales et le blocage des fertilisants : l'Afrique n'est pas souveraine sur le plan alimentaire.",
  },
  {
    img: "/images/rizcontamine.jpg",
    kicker: "L'aflatoxine, un poison invisible",
    titre: "Le riz importé, un danger pour la santé",
    sousTitre:
      "Analysé par l'ITA(Institut de Technologie Alimentaire), le riz importé révèle une proportion anormalement élevée d'aflatoxine(https://www.senenews.com/actualites/riz-importe-au-senegal-une-etude-revele-la-presence-dun-taux-eleve-daflatoxines-cancerigenes_594503.html), un contaminant invisible qui peut provoquer le cancer du foieainsi que des lésions hépatiques.",
    carteTitre: "La souveraineté alimentaire, une question de santé publique",
    carteTexte:
      "Consommé quotidiennement par toutes les classes sociales, le riz doit être préservé de toute intoxication : dépendre des importations, c'est aussi dépendre de leur qualité.",
  },
  {
    img: "/images/plan2030.jpg",
    kicker: "Stratégie de souveraineté alimentaire (2025-2034)",
    titre: "Mais où en est réellement le pays ?",
    sousTitre:
      "Aspirer au développement, c'est aussi produire localement les denrées de base. Le Sénégal s'est doté d'une stratégie de souveraineté alimentaire pour atteindre l'autosuffisance d'ici 2034.",
    carteTitre: "2034 : l'année de l'autosuffisance",
    carteTexte:
      "Inscrit dans l'agenda de transformation Sénégal 2050, ce plan vise à faire du pays une puissance agricole sous-régionale.",
  },
    {
    img: "/Jeunes_pousses.png",
    kicker: "Riz · Sénégal",
    titre: "Le marché sénégalais du riz, vers une autonomie réussie ?",
    sousTitre:
      "Un taux de couverture prévu de 95% en 2027 et de 100% en 2029 selon la DAPSA. Le Sénégal peut-il vraiment devenir autosuffisant en riz ? Enquête chiffrée.",
    carteTitre: "Quel rôle pour le riz dans cette stratégie ?",
    carteTexte:
      "Le riz y occupe une place centrale : produire localement toute la consommation d'ici 2030, réduire la dépendance aux importations et renforcer la sécurité alimentaire.",
  },
];

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const goTo = useCallback(
    (i) => {
      setDirection(i > index ? 1 : -1);
      setIndex((i + slides.length) % slides.length);
    },
    [index]
  );

  const slide = slides[index];

  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden bg-ink text-paper">
      {/* Image de fond */}
      <AnimatePresence mode="popLayout" custom={direction}>
        <motion.div
          key={index}
          custom={direction}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <Image
            src={slide.img}
            alt={slide.titre}
            fill
            priority={index === 0}
            className="object-cover"
            sizes="100vw"
          />
        </motion.div>
      </AnimatePresence>

      {/* Dégradé sombre pour la lisibilité */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-black/40 z-10" />

      {/* Contenu */}
      <div className="relative z-20 min-h-[100svh] max-w-6xl mx-auto px-5 md:px-12 flex flex-col lg:flex-row items-end justify-between gap-5 pt-20 pb-24 md:pb-32">
        {/* Colonne gauche : titre principal */}
        <div className="max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={`text-${index}`}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <p className="uppercase tracking-widest text-[11px] md:text-sm text-ocre-light mb-3 md:mb-4 font-sans">
                {slide.kicker}
              </p>
              <h1 className="text-2xl sm:text-3xl md:text-5xl font-serif font-bold leading-tight mb-4 md:mb-5">
                {slide.titre}
              </h1>
              <p className="text-sm sm:text-base md:text-lg text-paper/85 font-sans leading-relaxed max-w-xl">
                {slide.sousTitre}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Colonne droite : carte info */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`card-${index}`}
            initial={{ opacity: 0, x: 32 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 24 }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            className="w-full lg:w-[420px] bg-black/70 backdrop-blur-md rounded-xl p-5 md:p-8 shrink-0"
          >
            <h2 className="text-lg md:text-2xl font-serif font-bold mb-2 md:mb-4 text-paper">
              {slide.carteTitre}
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-paper/80 font-sans leading-relaxed">
              {slide.carteTexte}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Contrôles de navigation */}
      <div className="absolute bottom-5 right-5 md:bottom-8 md:right-12 z-30 flex items-center gap-3 md:gap-4">
        <button
          onClick={() => goTo(index - 1)}
          aria-label="Slide précédente"
          className="w-9 h-9 md:w-11 md:h-11 rounded-full border border-paper/40 flex items-center justify-center text-paper hover:bg-paper/10 transition-colors"
        >
          ←
        </button>

        <div className="flex items-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Slide ${i + 1}`}
              className={`h-[3px] rounded-full transition-all duration-300 ${
                i === index
                  ? "w-10 bg-ocre-light"
                  : "w-5 bg-paper/40 hover:bg-paper/70"
              }`}
            />
          ))}
        </div>

        <button
          onClick={() => goTo(index + 1)}
          aria-label="Slide suivante"
          className="w-9 h-9 md:w-11 md:h-11 rounded-full border border-paper/40 flex items-center justify-center text-paper hover:bg-paper/10 transition-colors"
        >
          →
        </button>
      </div>
    </section>
  );
}
