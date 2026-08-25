import Reveal from "./Reveal";

export default function Transition2029() {
  return (
    <section className="bg-paper text-ink py-10 md:py-14">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <Reveal>
          <p className="big-number text-7xl md:text-9xl text-ocre mb-10">
            2029
          </p>
          <p className="text-xl md:text-2xl font-serif leading-relaxed text-ink/90 mb-6">
            Le Sénégal s&apos;est fixé un objectif : atteindre
            l&apos;autosuffisance en riz.
          </p>
          <p className="text-xl md:text-2xl font-serif italic leading-relaxed text-ink/60">
            Mais où en est réellement le pays ?
          </p>
        </Reveal>
      </div>
    </section>
  );
}
