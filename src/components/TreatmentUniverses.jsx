import AnimatedSection from './AnimatedSection';

export default function TreatmentUniverses() {
  const comparisons = [
    {
      before: "Time que trava sob pressão, perde prazo, entrega abaixo do esperado",
      after: "Profissionais que mantêm foco e consistência mesmo em cenários exigentes"
    },
    {
      before: "Gestor que reage mal, gera medo e aumenta a rotatividade",
      after: "Liderança que sustenta o time e não é a causa do problema"
    },
    {
      before: "Conflitos que consomem tempo de gestão e deterioram a colaboração",
      after: "Relações mais claras, comunicação mais direta, menos ruído operacional"
    },
    {
      before: "Talentos que pedem demissão por esgotamento, não por salário",
      after: "Engajamento sustentado e retenção dos profissionais que importam"
    }
  ];

  return (
    <section className="bg-[#FAFAFA] pt-32 pb-0 px-8">
      <div className="max-w-7xl mx-auto">
        <AnimatedSection className="text-center mb-16">
          <div className="mb-6">
            <span className="inline-block border border-gray-400 rounded px-3 py-1 text-[11px] text-gray-600 font-manrope uppercase tracking-widest">
              Abordagem
            </span>
          </div>
          <h2 className="font-baskervville font-medium text-[44px] tracking-tight leading-tight mb-6 text-[#182126]">
            O que muda na sua empresa depois das palestras
          </h2>
          <p className="text-sm text-gray-500 font-manrope max-w-2xl mx-auto leading-relaxed">
            Cada resultado abaixo é trabalhado diretamente em um dos temas. Nada é genérico, o conteúdo é adaptado ao contexto real da sua organização.
          </p>
        </AnimatedSection>

        <div className="max-w-[800px] mx-auto pb-16">
          {comparisons.map((item, idx) => (
            <div
              key={idx} 
              className="bg-[#182126] rounded-3xl p-8 md:p-12 mb-12 sticky shadow-2xl border border-white/5"
              style={{ top: `calc(120px + ${idx * 24}px)` }}
            >
              {/* ANTES */}
              <div className="mb-8">
                <div className="mb-3">
                  <span className="inline-block border border-white/20 rounded px-2 py-0.5 text-[11px] text-white/40 font-manrope uppercase tracking-wider">
                    Antes
                  </span>
                </div>
                <p className="text-white/60 font-baskervville text-xl leading-relaxed">
                  {item.before}
                </p>
              </div>

              {/* Divider */}
              <div className="border-t border-white/10 mb-8"></div>

              {/* DEPOIS */}
              <div>
                <div className="mb-3">
                  <span className="inline-block bg-white/10 rounded px-2 py-0.5 text-[11px] text-white font-manrope uppercase tracking-wider">
                    Depois
                  </span>
                </div>
                <p className="text-white font-baskervville text-xl leading-relaxed">
                  {item.after}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
