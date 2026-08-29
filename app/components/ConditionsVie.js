import Reveal from "./Reveal";
import Question from "./Question";

export default function ConditionsVie() {
  return (
    <section className="max-w-4xl mx-auto px-6 py-8 md:py-10">
      <Reveal>
        <h2 className="text-3xl md:text-4xl font-serif font-bold mb-8 leading-snug">
          Produire le riz du pays, dans quelles conditions ?
        </h2>
        <p className="text-xl leading-relaxed mb-10 font-sans text-ink/90">
          La production étant essentiellement rurale (vallée du fleuve Sénégal,
          Casamance, bassin arachidier), les rizières y affrontent des
          contraintes que les statistiques régionales peinent à montrer. Les
          témoignages de Dembo et d&apos;El Hadj racontent ce que les chiffres
          globaux ne disent pas.
        </p>
      </Reveal>

      <Reveal delay={0.1}>
        <p className="uppercase tracking-widest text-xs text-green font-sans mb-3">
          Érosion et salinisation
        </p>
        <p className="text-xl leading-relaxed mb-10 font-sans text-ink/90">
          «&nbsp;On a de moins en moins d&apos;hectares à cause de
          l&apos;érosion côtière et de la salinisation des sols.&nbsp;» En
          Casamance, la mer avance et le sel gagne les rizières : chaque saison,
          les parcelles exploitables reculent. Ce que demande Dembo, de
          l&apos;aide pour lutter contre l&apos;érosion côtière et la
          salinisation des terres.
        </p>

        <p className="uppercase tracking-widest text-xs text-green font-sans mb-3">
          La force des bras
        </p>
        <p className="text-xl leading-relaxed font-sans text-ink/90">
          «&nbsp;Jusqu&apos;à présent, on utilise le kadiandou, pendant que les
          autres utilisent des tracteurs. De ce fait, on produit moins.&nbsp;»
          Le quotidien d&apos;El Hadj Sagna : l&apos;outil traditionnel contre
          les machines des autres exploitations. Sa demande : des tracteurs,
          pour produire plus et enfin vendre le surplus.
        </p>
      </Reveal>

      <Question>
        Produire davantage, oui  mais ce riz pourra-t-il ensuite trouver sa
        place sur le marché, face à l&apos;importé ?
      </Question>
    </section>
  );
}
