import AnimatedSection from './AnimatedSection';

export default function Footer() {
  return (
    <footer className="bg-[#FAFAFA] pt-24 pb-12 px-8 border-t border-[#8B8C8C]">
      <AnimatedSection className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
        <div className="col-span-1 md:col-span-2">
          <img src="/images/logo.svg" alt="Adilson Souza" className="h-[22px] mb-6 invert opacity-90" />
        </div>
        
        <div>
          <h4 className="text-xs uppercase tracking-widest text-[#182126] mb-6">Especialidades</h4>
          <ul className="space-y-4 text-sm text-[#182126]/70 font-light">
            <li><a href="#" className="hover:text-[#BBA88E] transition-colors">Palestras</a></li>
            <li><a href="#" className="hover:text-[#BBA88E] transition-colors">Workshops</a></li>
            <li><a href="#" className="hover:text-[#BBA88E] transition-colors">Mentorias</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-widest text-[#182126] mb-6">Empresa</h4>
          <ul className="space-y-4 text-sm text-[#182126]/70 font-light">
            <li><a href="#sobre" className="hover:text-[#BBA88E] transition-colors">Sobre</a></li>
            <li><a href="#metodologia" className="hover:text-[#BBA88E] transition-colors">Metodologia</a></li>
            <li><a href="https://wa.me/5511913291700" target="_blank" rel="noopener noreferrer" className="hover:text-[#BBA88E] transition-colors">Contato</a></li>
          </ul>
        </div>
      </AnimatedSection>

      <AnimatedSection delay={0.2} className="max-w-7xl mx-auto pt-8 border-t border-[#8B8C8C] text-[14px] text-[#4A5559] text-center">
        <p>© 2024 Adilson Souza. Todos os direitos reservados.</p>
      </AnimatedSection>
    </footer>
  );
}
