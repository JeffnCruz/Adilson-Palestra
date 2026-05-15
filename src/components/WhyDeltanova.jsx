import AnimatedSection from './AnimatedSection';

export default function WhyDeltanova() {
  return (
    <section className="bg-[#FAFAFA] w-full py-32 px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Header Area */}
          <AnimatedSection className="md:col-span-2 p-2 self-center" direction="up">
            <div className="mb-6">
              <span className="inline-block border border-gray-400 rounded px-3 py-1 text-[11px] text-gray-600 font-manrope uppercase tracking-widest">
                Problema Atual
              </span>
            </div>
            <h2 className="font-baskervville font-medium text-[44px] tracking-tight leading-[1.1] mb-6 text-[#182126]">
              Sua empresa já está pagando o custo, mesmo sem perceber
            </h2>
            <p className="text-base text-gray-600 font-manrope">
              Os impactos da saúde mental aparecem desta forma nos relatórios.
            </p>
          </AnimatedSection>

          {/* Card 1 */}
          <AnimatedSection delay={0.1} className="bg-[#E5E6E5] rounded-lg p-8 flex flex-col justify-between min-h-[220px]">
            <p className="font-baskervville text-[20px] md:text-[24px] font-light leading-[32px] text-[#1a1a1a]">
              Afastamentos e absenteísmo que crescem a cada trimestre.
            </p>
            <div className="w-12 h-1 bg-[#182126] mt-8"></div>
          </AnimatedSection>

          {/* Card 2 */}
          <AnimatedSection delay={0.2} className="bg-[#E5E6E5] rounded-lg p-8 flex flex-col justify-between min-h-[220px]">
            <p className="font-baskervville text-[20px] md:text-[24px] font-light leading-[32px] text-[#1a1a1a]">
              Turnover elevado e perda de talentos que custam caro a reposição.
            </p>
            <div className="w-12 h-1 bg-[#182126] mt-8"></div>
          </AnimatedSection>

          {/* Card 3 (Wide) */}
          <AnimatedSection delay={0.3} className="md:col-span-2 bg-[#E5E6E5] rounded-lg p-8 md:p-10 flex flex-col justify-between min-h-[220px]">
            <p className="font-baskervville text-[20px] md:text-[24px] font-light leading-[32px] text-[#1a1a1a]">
              Clima deteriorado que drena energia e dificulta colaboração.
            </p>
            <div className="w-12 h-1 bg-[#182126] mt-8"></div>
          </AnimatedSection>

          {/* Card 4 */}
          <AnimatedSection delay={0.4} className="bg-[#E5E6E5] rounded-lg p-8 flex flex-col justify-between min-h-[220px]">
            <p className="font-baskervville text-[20px] md:text-[24px] font-light leading-[32px] text-[#1a1a1a]">
              Queda de produtividade e dificuldade crônica de foco.
            </p>
            <div className="w-12 h-1 bg-[#182126] mt-8"></div>
          </AnimatedSection>

          {/* Card 5 */}
          <AnimatedSection delay={0.5} className="bg-[#E5E6E5] rounded-lg p-8 flex flex-col justify-between min-h-[220px]">
            <p className="font-baskervville text-[20px] md:text-[24px] font-light leading-[32px] text-[#1a1a1a]">
              Lideranças que travam diante da pressão e contaminam o time.
            </p>
            <div className="w-12 h-1 bg-[#182126] mt-8"></div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
