import AnimatedSection from './AnimatedSection';

export default function Hero() {
  return (
    <header className="relative min-h-[100dvh] md:min-h-screen flex items-end pt-24 pb-36 md:pb-28 overflow-hidden bg-[#182126]">
      <div className="absolute inset-0 bg-cover bg-center opacity-80 bg-[url(https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/variants/08f0e618-c8f0-4948-b2e8-28376317b11c/1600w.jpg)]"></div>
      <div className="absolute top-0 right-0 bottom-0 left-0 bg-[#182126] overflow-hidden">
        <img
          src="/images/banner.jpg"
          alt="Palestra de Adilson Souza"
          className="absolute inset-0 w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#182126]/50 via-[#182126]/10 to-transparent"></div>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-8 flex flex-col lg:flex-row justify-between items-center gap-16 lg:gap-8">
        <AnimatedSection delay={0.2} direction="up" className="max-w-5xl text-white">
          <h1 className="font-baskervville text-[32px] md:text-[60px] font-normal tracking-tight leading-tight mb-6">
            Saúde mental não é benefício.<br className="hidden md:block" /> É estratégia de performance.
          </h1>
          <p className="font-manrope text-[16px] md:text-[20px] text-white/80 mb-10 max-w-5xl leading-relaxed">
            Palestras corporativas com base na psicologia e na aplicação prática para reduzir estresse, aumentar engajamento e melhorar resultados da sua equipe.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <a href="https://wa.me/5511913291700" target="_blank" rel="noopener noreferrer" className="border border-white/50 text-white text-[16px] font-light tracking-wide px-8 py-3 rounded-full hover:bg-white hover:text-[#1A1A1A] transition-colors duration-500">
              Solicitar proposta
            </a>
          </div>
        </AnimatedSection>


      </div>

      <div className="absolute bottom-0 w-full border-t border-white/10 bg-white/5 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-8 py-5">
          <div className="flex flex-wrap justify-center md:justify-between items-center gap-4 md:gap-0 text-[10px] md:text-xs text-white/60 uppercase tracking-[0.2em]">
            <span className="hover:text-white cursor-pointer transition-colors">SAÚDE MENTAL</span>
            <span className="hover:text-white cursor-pointer transition-colors">PRODUTIVIDADE</span>
            <span className="hover:text-white cursor-pointer transition-colors">INTELIGÊNCIA EMOCIONAL</span>
            <span className="hover:text-white cursor-pointer transition-colors">LIDERANÇA</span>
            <span className="hover:text-[#BBA88E] cursor-pointer transition-colors">PERFORMANCE</span>
          </div>
        </div>
      </div>
    </header>
  );
}
