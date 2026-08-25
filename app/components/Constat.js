import Reveal from "./Reveal";
import Question from "./Question";

export default function Constat() {
  return (
    <section className="max-w-4xl mx-auto px-6 py-8 md:py-10">
      <Reveal>
       
        <h2 className="text-3xl md:text-4xl font-serif font-bold mb-8 leading-snug">
          Une céréale du quotidien. 
        </h2>

        <p className="text-xl leading-relaxed mb-6 font-sans text-ink/90">
          Principale composante du thiébou dieune, le riz occupe une place de premier
          plan dans l'alimentation des Sénégalais : 90 kg par habitant et par an
          selon la FAO, pour une population qui croît de 2,91% chaque année.
          Nourrir le pays est un enjeu majeur, qui concerne tous les acteurs, des
          producteurs aux consommateurs en passant par les instances de régulation.
        </p>

        <p className="text-xl leading-relaxed mb-12 font-sans text-ink/90">
          La production locale, fer de lance d'une économie qui se veut souveraine et
          prospère, joue ici un rôle clé. Mais au cours des derniers mois, des
          acteurs ont vu une partie de leur stock pourrir dans les entrepôts,
          saturés de riz importé — d'où le blocage des importations décidé en
          juillet 2026 pour un mois.
        </p>
      </Reveal>

      <Reveal delay={0.15}>
        <div className="border-t border-line pt-8 flex items-baseline gap-4">
          <span className="big-number text-6xl md:text-7xl text-green">
            52%
          </span>
          <span className="font-sans text-ink/70 max-w-xs">
            des besoins nationaux en riz couverts par la production locale en
            2023
          </span>
        </div>
        <p className="font-sans text-xs text-ink/40 mt-4">
          Source : DAPSA, 2024
        </p>
      </Reveal>

      <Question>
         La production
        parvient-elle à suivre une population qui croît de 2,91% chaque
        année ?
      </Question>
    </section>
  );
}