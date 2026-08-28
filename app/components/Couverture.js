import Image from "next/image";
import Reveal from "./Reveal";

export default function Couverture() {
  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden bg-ink text-paper">
      {/* Visuel principal : presque toute la hauteur disponible */}
      <div className="absolute inset-0">
        <Image
          src="/images/rice.jpg"
          alt="Champ de riz au Sénégal"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        {/* Voile léger sur l'ensemble de l'image pour le contraste du texte */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/25 to-black/55" />
      </div>

      {/* Texte superposé directement au visuel — aucun panneau, aucune carte */}
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-6">
        <Reveal>
          <p className="uppercase tracking-[0.35em] text-[11px] md:text-sm text-paper/80 font-sans font-bold mb-6 md:mb-8">
            Autosuffisance en riz · Horizon 2029
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <h1 className="font-serif font-bold text-paper leading-[1.05] text-[13vw] sm:text-[11vw] md:text-7xl lg:text-8xl max-w-6xl">
            Le marché sénégalais
            <br />
            du riz, vers une{" "}
            <em className="italic text-ocre-light">autonomie</em>
            <br />
            <em className="italic text-ocre-light">réussie</em>&nbsp;?
          </h1>
        </Reveal>

        <Reveal delay={0.3}>
          <p className="mt-8 md:mt-10 max-w-xl text-sm sm:text-base md:text-lg text-paper/80 font-sans leading-relaxed">
            Production, superficies, prix, conditions de vie :
            une enquête datajournalistique sur les chiffres d&apos;une
            promesse nationale.
          </p>
        </Reveal>
      </div>

      {/* Indicateur de défilement */}
      <Reveal delay={0.5}>
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
          <span className="uppercase tracking-[0.25em] text-[10px] text-paper/60 font-sans">
            Défiler
          </span>
          <span className="block w-px h-9 bg-gradient-to-b from-paper/70 to-transparent" />
        </div>
      </Reveal>
    </section>
  );
}
