import Image from "next/image";
import Reveal from "./Reveal";

export default function Couverture() {
  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden bg-ink text-paper">
      {/* Photographie immersive plein écran */}
      <div className="absolute inset-0">
        <Image
          src="/images/rice.jpg"
          alt="Champ de riz au Sénégal"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        {/* Assombrissement latéral gauche pour la lisibilité, transparent vers la droite */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />
      </div>

      {/* Bloc éditorial aligné à gauche, sur la zone sombre de l'image */}
      <div className="relative z-10 min-h-[100svh] max-w-6xl mx-auto px-6 md:px-12 flex flex-col justify-center">
        <div className="max-w-2xl lg:max-w-3xl">
          <Reveal>
            <h1 className="font-sans font-extrabold text-paper text-5xl sm:text-6xl md:text-7xl leading-[1.05] tracking-tight mb-6 md:mb-8 drop-shadow-lg">
              Auto-suffisance en riz&nbsp;:
              <br />
              La promesse de 2029
              <br />
              à l&apos;épreuve des chiffres
            </h1>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="font-sans text-lg sm:text-xl md:text-2xl font-normal leading-[1.6] text-paper/90 drop-shadow max-w-xl lg:max-w-2xl">
              Ces derniers mois, dans les entrepôts du Sénégal, des tonnes de
              riz local sont toujours en stockage, faute d&apos;acheteurs. En
              cause : des stocks saturés de riz importé, au point que
              l&apos;État a dû suspendre les importations pendant un mois, en
              juillet 2026. Une scène presque absurde, qui résume un paradoxe
              bien réel : le pays veut atteindre l&apos;autosuffisance en riz
              d&apos;ici 2029, mais peine encore à écouler ce qu&apos;il
              produit. Entre champs qui s&apos;étendent, rendements à la traîne
              et consommateurs partagés, cet objectif est-il vraiment à portée
              de main ?
            </p>
          </Reveal>
        </div>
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