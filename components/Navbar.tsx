
import React from 'react';

interface NavbarProps {
  onToggleAdmin: () => void;
  isAdmin: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ onToggleAdmin, isAdmin }) => {
  return (
    <nav className="sticky top-0 z-50 bg-[#0a0a0a]/95 backdrop-blur-md border-b border-white/5 px-4 md:px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Desktop Left Nav */}
        <div className="hidden lg:flex items-center gap-6 text-[10px] xl:text-sm font-medium tracking-widest text-white/70 uppercase">
          <a href="#" className="hover:text-gold transition-colors" onClick={(e) => { e.preventDefault(); if(isAdmin) onToggleAdmin(); }}>Início</a>
          <a href="#" className="hover:text-gold transition-colors">Profissional</a>
          <a href="#" className="hover:text-gold transition-colors">Barbearia</a>
        </div>

        {/* Branding - Always visible, scales down on mobile */}
        <div className="flex flex-col items-center">
          <div className="text-lg md:text-2xl font-serif font-bold text-gold tracking-widest leading-none">O CAVALEIRO</div>
          <div className="text-[8px] md:text-[10px] tracking-[0.4em] text-white/50 uppercase mt-1">Barbearia</div>
        </div>

        {/* Right Nav & Actions */}
        <div className="flex items-center gap-3 md:gap-8">
          <div className="flex items-center gap-3 md:gap-6 text-[10px] md:text-sm font-medium tracking-widest text-white/70 uppercase">
            {/* Show Agendar on small screens only if not in admin mode */}
            {!isAdmin && (
              <a 
                href="#agendar" 
                className="text-gold border-b border-gold pb-0.5 md:pb-1 transition-colors md:block" 
                onClick={(e) => { 
                  // Smooth scroll on mobile
                  const el = document.getElementById('agendar');
                  if(el) {
                    e.preventDefault();
                    el.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
              >
                Agendar
              </a>
            )}
            
            {/* Contato hidden on mobile to save space, visible on tablet+ */}
            <a href="#" className="hidden md:block hover:text-gold transition-colors">Contato</a>
            
            <button 
              onClick={onToggleAdmin}
              className={`text-[8px] md:text-xs px-2 md:px-3 py-1 border border-gold/30 rounded hover:bg-gold/10 transition-all ${isAdmin ? 'bg-gold text-black border-gold' : 'text-gold'}`}
            >
              {isAdmin ? 'Sair' : 'Admin'}
            </button>
          </div>
          <button className="text-white/70 hover:text-gold hidden xs:block">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 md:h-5 md:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
