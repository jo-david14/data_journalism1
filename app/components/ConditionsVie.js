import Image from "next/image";
import Reveal from "./Reveal";
import Question from "./Question";

export default function ConditionsVie() {
  return (
    <section className="max-w-4xl mx-auto px-6 py-8 md:py-10">
      <Reveal>
        <h2 className="text-3xl md:text-4xl font-serif font-bold mb-8 leading-snug">
          Produire le riz du pays, dans quelles conditions ? 
        </h2>
        <p className="text-xl leading-relaxed mb-6 font-sans text-ink/90">
          La production étant essentiellement rurale (vallée du fleuve Sénégal,
          Casamance, bassin arachidier), les services publics y ont coutume
          d'être le parent pauvre. Depuis 2020, les efforts de l'État tentent,
          tant bien que mal, de rapprocher ces services des populations rurales
          et agricoles.
        </p>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="relative w-full h-80 md:h-[420px] rounded-lg overflow-hidden mb-10">
          <Image
            src="/struct_sante.png"
            alt="Structure sanitaire en zone rurale"
            fill
            className="object-cover"
          />
        </div>
      </Reveal>

      <Reveal delay={0.15}>
        <p className="uppercase tracking-widest text-xs text-green font-sans mb-3">
          Accès aux soins
        </p>
        <p className="text-xl leading-relaxed mb-10 font-sans text-ink/90">
          En Casamance, les infirmiers d'État bondissent de 70,73% (164 en 2016,
          280 en 2022), les gynécologues passent de 3 à 10, et les postes de santé
          augmentent de 20,79%.
        </p>

        <p className="uppercase tracking-widest text-xs text-green font-sans mb-3">
          Accès à l&apos;eau améliorée
        </p>
        <p className="text-xl leading-relaxed mb-10 font-sans text-ink/90">
          En milieu rural, robinets publics (20,2% → 8,8%) et puits non protégés
          (21,9% → 15,4%) reculent au profit des robinets dans les logements
          (34,8% → 59,2%).
        </p>

        <p className="uppercase tracking-widest text-xs text-green font-sans mb-3">
          Accès à l&apos;électricité
        </p>
        <p className="text-xl leading-relaxed font-sans text-ink/90">
          Le taux d'électrification rural a plus que doublé entre 2016 et 2023 (65,58%).
          « Grâce à l'électricité, nous utilisons des moissonneuses, des batteuses, et avons
          une connexion internet plus stable. », témoigne Moussa, riziculteur à Matam.
        </p>
      </Reveal>

      <Question>
        Produire davantage, oui  mais ce riz pourra-t-il ensuite trouver sa
        place sur le marché, face à l&apos;importé ?
      </Question>
    </section>
  );
}