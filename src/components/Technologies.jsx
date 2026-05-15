import AnimatedSection from './AnimatedSection';

export default function Technologies() {
  const techs = [
    { tag: "Metodologia", title: "Dinâmicas de Grupo", desc: "Aplicação prática de conceitos psicológicos", img: "/images/tech-1.jpg" },
    { tag: "Foco", title: "Segurança Psicológica", desc: "Criação de ambientes de confiança", img: "/images/tech-2.jpg" },
    { tag: "Estratégia", title: "Gestão de Crise", desc: "Ferramentas para lidar com alta pressão", img: "/images/tech-3.jpg" },
    { tag: "Performance", title: "Foco e Atenção", desc: "Técnicas de concentração e produtividade", img: "/images/tech-4.jpg" }
  ];

  return (
    <section id="metodologia" className="overflow-hidden text-white bg-[#182126] pt-14 px-8 pb-0">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-16">
          <AnimatedSection direction="left">
            <h2 className="font-baskervville font-medium text-[40px] tracking-tight mb-4">
              Pilares e Metodologia
            </h2>
            <p className="text-sm text-white/60 max-w-sm">Uma seleção de abordagens estratégicas para redefinir os padrões de performance da sua equipe.</p>
          </AnimatedSection>
        </div>

        <div className="flex gap-8 overflow-x-auto pb-8 snap-x scrollbar-hide" style={{ scrollbarWidth: 'none' }}>
          {techs.map((tech, index) => (
            <AnimatedSection key={index} delay={index * 0.1} direction="up" className="min-w-[300px] md:min-w-[400px] snap-start group cursor-pointer">
              <div className="aspect-[3/4] bg-[#4A5559] relative mb-6 overflow-hidden flex items-center justify-center">
                <img src={tech.img} alt={tech.title} className="w-full h-full object-cover mix-blend-luminosity opacity-60 group-hover:mix-blend-normal group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" />
                <div className="absolute inset-0 border border-white/10 group-hover:border-[#BBA88E]/50 transition-colors duration-500"></div>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <div className="text-[11px] text-[#BBA88E] uppercase tracking-widest mb-2">{tech.tag}</div>
                  <h3 className="text-2xl tracking-tight mb-1" style={{ fontFamily: "'Cormorant Garamond', serif" }}>{tech.title}</h3>
                  <p className="text-sm text-white/50">{tech.desc}</p>
                </div>

              </div>
            </AnimatedSection>
          ))}
        </div>


      </div>
    </section>
  );
}
