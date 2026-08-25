import Reveal from "./Reveal";

export default function Question({ children }) {
  return (
    <Reveal delay={0.1}>
      <p className="mt-8 text-xl md:text-2xl font-serif italic leading-snug text-ink/70 border-l-2 border-ocre pl-6">
        {children}
      </p>
    </Reveal>
  );
}
