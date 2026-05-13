export default function Footer() {
  return (
    <footer className="bg-[#FAFAFA] pt-24 pb-12 px-8 border-t border-[#8B8C8C]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
        <div className="col-span-1 md:col-span-2">
          <div className="text-2xl tracking-tighter uppercase font-medium mb-6 text-[#182126]">Adilson Souza</div>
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
            <li><a href="#" className="hover:text-[#BBA88E] transition-colors">Sobre</a></li>
            <li><a href="#" className="hover:text-[#BBA88E] transition-colors">Masterclass</a></li>
            <li><a href="#" className="hover:text-[#BBA88E] transition-colors">Contato</a></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center pt-8 border-t border-[#8B8C8C] text-[14px] text-[#4A5559]">
        <p>© 2024 Adilson Souza. Todos os direitos reservados.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-[#182126] transition-colors">Avisos Legais</a>
          <a href="#" className="hover:text-[#182126] transition-colors">Política de Privacidade</a>
        </div>
      </div>
    </footer>
  );
}
