export default function Navigation() {
  return (
    <nav className="absolute w-full z-50 py-8">
      <div className="max-w-7xl mx-auto px-8 flex justify-between items-center text-white mix-blend-difference">
        <a href="#" className="flex items-center">
          <img src="/logo.svg" alt="Adilson Souza" className="h-[22px]" />
        </a>
        <div className="hidden md:flex gap-10 font-manrope text-base tracking-wide text-white/80">
          <a href="#" className="hover:text-white transition-colors">Home</a>
          <a href="#" className="hover:text-white transition-colors">Serviços</a>
          <a href="#" className="hover:text-white transition-colors">Sobre</a>
          <a href="#" className="hover:text-white transition-colors">Contato</a>
        </div>
      </div>
    </nav>
  );
}
