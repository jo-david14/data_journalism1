import Reveal from "./Reveal";

export default function Conclusion() {
  return (
    <section className="bg-[#EAE9E9] text-ink py-8 md:py-10">
      <div className="max-w-4xl mx-auto px-6">
        <Reveal>
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-10 leading-snug">
            Plus que quatre ans pour y croire
          </h2>

          <p className="text-xl leading-relaxed mb-6 font-sans text-ink/90">
           Le riz, aliment le plus simple qui soit, cristallise pourtant des enjeux sanitaires et économiques bien plus vastes. Avec <strong>19 millions d&apos;habitants</strong> à nourrir, le Sénégal ne peut pas encore se reposer sur sa seule production. Produire local, c&apos;est renforcer sa souveraineté alimentaire et garantir une alimentation de qualité. Mais que faire quand les prix, et les habitudes, tirent dans l&apos;autre sens ? À quatre ans de l&apos;échéance, la réponse sénégalaise tient en un mot : persévérer. <strong>Et surtout, ne pas lâcher ses producteurs.</strong>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
