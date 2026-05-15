import AnimatedSection from './AnimatedSection';

export default function ContactCTA() {
  return (
    <section className="pt-32 pb-14 px-8 bg-[#FAFAFA]">
      <div className="max-w-7xl mx-auto bg-[#182126] rounded-xl py-24 px-8 text-center">
        <AnimatedSection className="max-w-3xl mx-auto">
          <h2 className="font-baskervville font-medium text-[44px] tracking-tight mb-8 text-white leading-tight">
            Transforme saúde mental em resultado dentro da sua empresa
          </h2>
          <p className="text-base text-white/60 mb-12 font-light leading-relaxed">
            Se você busca uma abordagem estratégica, prática e alinhada com os desafios reais do seu time, vamos conversar.
          </p>
          <div className="flex justify-center">
            <a href="https://wa.me/5511913291700" target="_blank" rel="noopener noreferrer" className="inline-block border border-white/20 text-white text-[16px] tracking-widest px-10 py-4 rounded-full hover:bg-white hover:text-[#182126] transition-all duration-500">
              Solicitar proposta
            </a>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
