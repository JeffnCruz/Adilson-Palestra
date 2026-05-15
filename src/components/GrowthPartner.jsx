import AnimatedSection from './AnimatedSection';

export default function GrowthPartner() {
  return (
    <section id="sobre" className="py-32 px-8 max-w-7xl mx-auto">
      <div className="flex flex-col lg:flex-row gap-20 items-center">
        <AnimatedSection direction="left" className="flex-1 space-y-6">
          <div className="inline-block border border-[#8B8C8C] text-[#182126]/70 text-[11px] px-3 py-1 uppercase tracking-widest rounded-sm mb-2">
            Sobre
          </div>
          <h2 className="font-baskervville font-medium text-[48px] tracking-tight text-[#182126] leading-none mb-2">
            Adilson Souza
          </h2>
          <p className="text-sm font-semibold text-[#182126]/70 tracking-wider uppercase mb-8">
            Psicólogo <span className="mx-1">·</span> <span className="font-bold text-[#182126]">CRP 06/140931</span>
          </p>
          
          <div className="space-y-5 text-base text-[#182126]/70 leading-relaxed">
            <p>
              Psicólogo com atuação em contextos de alta pressão, incluindo atendimento clínico individual, famílias em situações de crise e organizações que precisam de mais do que motivação.
            </p>
            <p>
              Ao longo da trajetória, percebeu um padrão: as empresas investem em treinamentos técnicos, mas ignoram o fator que mais afeta a performance, que é o estado emocional de quem executa.
            </p>
          </div>

          <p className="text-[22px] font-baskervville font-semibold italic text-[#182126] pt-6 leading-snug">
            "Meu trabalho é aplicar psicologia de forma estratégica. Não para fazer as pessoas se sentirem bem por um dia, mas para mudar como elas funcionam sob pressão."
          </p>
        </AnimatedSection>

        <AnimatedSection direction="right" delay={0.2} className="flex-1 w-full flex justify-end">
          <img 
            src="/images/adilson-souza.jpg" 
            alt="Adilson Souza" 
            className="w-full max-w-lg aspect-square object-cover rounded-xl shadow-lg"
          />
        </AnimatedSection>
      </div>
    </section>
  );
}
