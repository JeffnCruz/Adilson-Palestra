import AnimatedSection from './AnimatedSection';

export default function Profiles() {
  const themes = [
    {
      title: "Saúde Mental e Produtividade",
      desc: "Como fatores emocionais impactam diretamente a performance",
      icon: "solar:health-linear"
    },
    {
      title: "Inteligência Emocional Corporativa",
      desc: "Gestão de emoções em contextos de pressão e alta demanda",
      icon: "solar:users-group-two-rounded-linear"
    },
    {
      title: "Liderança e Segurança Psicológica",
      desc: "Como líderes influenciam comportamento e clima da equipe",
      icon: "solar:shield-star-linear"
    },
    {
      title: "Gestão do Estresse e Burnout",
      desc: "Prevenção e estratégias práticas para ambientes exigentes",
      icon: "solar:battery-charge-minimalistic-linear"
    },
    {
      title: "Comunicação e Relações no Trabalho",
      desc: "Redução de conflitos e fortalecimento da colaboração",
      icon: "solar:chat-round-line-linear"
    }
  ];

  return (
    <section id="conteudo" className="pt-16 pb-32 px-8 max-w-7xl mx-auto border-b border-[#EBE9E4]">
      <AnimatedSection className="text-center mb-20">
        <div className="mb-6">
          <span className="inline-block border border-gray-400 rounded px-3 py-1 text-[11px] text-gray-600 font-manrope uppercase tracking-widest">
            Conteúdo
          </span>
        </div>
        <h2 className="font-baskervville font-medium text-[40px] tracking-tight mb-6 text-[#182126]">
          Temas adaptáveis à realidade da empresa
        </h2>
      </AnimatedSection>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#EBE9E4] border border-[#EBE9E4]">
        {themes.map((theme, index) => (
          <AnimatedSection
            key={index}
            delay={index * 0.1}
            className={`bg-[#F9F8F6] p-12 hover:bg-white transition-colors duration-500 ${index === 4 ? 'md:col-span-2' : ''}`}
          >
            <div className="w-12 h-12 bg-[#EBE9E4] rounded-full flex items-center justify-center mb-8">
              <iconify-icon icon={theme.icon} className="text-2xl text-[#1A1A1A]"></iconify-icon>
            </div>
            <h3 className="text-2xl tracking-tight mb-4 font-baskervville text-[#1A1A1A]">{theme.title}</h3>
            <p className="text-sm text-gray-500 mb-8 min-h-[4rem]">{theme.desc}</p>
          </AnimatedSection>
        ))}
      </div>
    </section>
  );
}
