import { useState, useEffect } from 'react';

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  // Detecta o scroll para fixar o menu
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Previne scroll do body quando o menu mobile está aberto
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  return (
    <nav className={`w-full z-50 transition-all duration-300 ${isScrolled ? 'fixed top-0 py-4 bg-[#182126]/85 backdrop-blur-md border-b border-white/10 shadow-lg' : 'absolute py-8 bg-transparent'}`}>
      <div className={`max-w-7xl mx-auto px-8 flex justify-between items-center text-white transition-all duration-300 ${isScrolled ? '' : 'mix-blend-difference'}`}>
        <a href="#" className="flex items-center relative z-[60]">
          <img src="/images/logo.svg" alt="Adilson Souza" className="h-[22px]" />
        </a>
        
        {/* Menu Desktop */}
        <div className="hidden md:flex gap-10 font-manrope text-base tracking-wide text-white/80">
          <a href="#" className="hover:text-white transition-colors">Home</a>
          <a href="#conteudo" className="hover:text-white transition-colors">Serviços</a>
          <a href="#sobre" className="hover:text-white transition-colors">Sobre</a>
          <a href="https://wa.me/5511913291700" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Contato</a>
        </div>

        {/* Botão Menu Mobile */}
        <button 
          className="md:hidden flex items-center justify-center w-10 h-10 text-white focus:outline-none relative z-[60]"
          onClick={toggleMenu}
        >
          {isMenuOpen ? (
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          )}
        </button>
      </div>

      {/* Overlay Menu Mobile */}
      <div className={`fixed inset-0 bg-[#1A1A1A] flex flex-col items-center justify-center transition-all duration-500 z-[55] md:hidden ${isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div className="flex flex-col items-center gap-10 font-baskervville text-3xl tracking-wide text-white">
          <a href="#" onClick={closeMenu} className="hover:text-gray-300 transition-colors">Home</a>
          <a href="#conteudo" onClick={closeMenu} className="hover:text-gray-300 transition-colors">Serviços</a>
          <a href="#sobre" onClick={closeMenu} className="hover:text-gray-300 transition-colors">Sobre</a>
          <a href="https://wa.me/5511913291700" target="_blank" rel="noopener noreferrer" onClick={closeMenu} className="hover:text-gray-300 transition-colors">Contato</a>
        </div>
      </div>
    </nav>
  );
}
