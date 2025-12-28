
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BookingProcess from './components/BookingProcess';
import AdminPanel from './components/AdminPanel';
import Login from './components/Login';
import { SERVICES, PROFESSIONALS, TIME_SLOTS } from './constants';
import { Service, Professional } from './types';

const App: React.FC = () => {
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  
  // Inicializa o estado a partir do localStorage ou usa as constantes padrão
  const [services, setServices] = useState<Service[]>(() => {
    const saved = localStorage.getItem('barber_services');
    return saved ? JSON.parse(saved) : SERVICES;
  });
  const [professionals, setProfessionals] = useState<Professional[]>(() => {
    const saved = localStorage.getItem('barber_professionals');
    return saved ? JSON.parse(saved) : PROFESSIONALS;
  });
  const [timeSlots, setTimeSlots] = useState<string[]>(() => {
    const saved = localStorage.getItem('barber_time_slots');
    return saved ? JSON.parse(saved) : TIME_SLOTS;
  });
  const [availableDays, setAvailableDays] = useState<number[]>(() => {
    const saved = localStorage.getItem('barber_available_days');
    return saved ? JSON.parse(saved) : [1, 2, 3, 4, 5, 6];
  });

  const handleSaveAll = (
    newServices: Service[], 
    newProfessionals: Professional[], 
    newTimeSlots: string[], 
    newAvailableDays: number[]
  ) => {
    // Atualiza o estado da aplicação
    setServices(newServices);
    setProfessionals(newProfessionals);
    setTimeSlots(newTimeSlots);
    setAvailableDays(newAvailableDays);

    // Persiste no navegador para não perder ao recarregar a página
    localStorage.setItem('barber_services', JSON.stringify(newServices));
    localStorage.setItem('barber_professionals', JSON.stringify(newProfessionals));
    localStorage.setItem('barber_time_slots', JSON.stringify(newTimeSlots));
    localStorage.setItem('barber_available_days', JSON.stringify(newAvailableDays));
    
    return true;
  };

  const toggleAdmin = () => {
    if (isAdminMode) {
      setIsAdminMode(false);
      setIsAuthenticated(false);
    } else {
      setIsAdminMode(true);
    }
  };

  const handleLogin = (success: boolean) => {
    if (success) {
      setIsAuthenticated(true);
    }
  };

  return (
    <div className="min-h-screen flex flex-col selection:bg-gold selection:text-black">
      <Navbar onToggleAdmin={toggleAdmin} isAdmin={isAdminMode && isAuthenticated} />
      
      <main className="flex-grow bg-[#0a0a0a]">
        {isAdminMode ? (
          isAuthenticated ? (
            <div className="min-h-screen">
               <AdminPanel 
                 initialServices={services}
                 initialProfessionals={professionals}
                 initialTimeSlots={timeSlots}
                 initialAvailableDays={availableDays}
                 onSave={handleSaveAll}
               />
            </div>
          ) : (
            <Login onLogin={handleLogin} onCancel={() => setIsAdminMode(false)} />
          )
        ) : (
          <>
            {/* Hero Section */}
            <section className="relative h-[400px] overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=2070&auto=format&fit=crop" 
                alt="Barbershop Atmosphere" 
                className="absolute inset-0 w-full h-full object-cover opacity-30 scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-transparent to-[#0a0a0a]"></div>
              <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
                <h1 className="text-4xl md:text-7xl font-serif text-gold uppercase tracking-[0.3em] mb-4 drop-shadow-2xl text-center">
                  Agende seu Ritual
                </h1>
                <p className="text-sm md:text-lg text-white/60 tracking-widest font-light max-w-2xl uppercase">
                  Onde a tradição encontra o refinamento moderno para o homem de bom gosto.
                </p>
              </div>
            </section>

            {/* Booking Section */}
            <section id="agendar" className="py-20 bg-gradient-to-b from-[#0a0a0a] to-[#121212]">
              <BookingProcess 
                services={services}
                professionals={professionals}
                timeSlots={timeSlots}
                availableDays={availableDays}
              />
            </section>

            {/* Features Section */}
            <section className="py-24 border-y border-white/5 bg-[#050505]">
               <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
                  <div>
                    <div className="text-3xl text-gold mb-4">🏆</div>
                    <h3 className="text-gold font-serif uppercase tracking-widest mb-3">Qualidade Premium</h3>
                    <p className="text-sm text-white/40 leading-relaxed">Produtos de primeira linha e técnicas exclusivas para um resultado impecável.</p>
                  </div>
                  <div>
                    <div className="text-3xl text-gold mb-4">☕</div>
                    <h3 className="text-gold font-serif uppercase tracking-widest mb-3">Conforto & Lazer</h3>
                    <p className="text-sm text-white/40 leading-relaxed">Ambiente climatizado, bar exclusivo com cafés e drinks para sua espera ser um prazer.</p>
                  </div>
                  <div>
                    <div className="text-3xl text-gold mb-4">📍</div>
                    <h3 className="text-gold font-serif uppercase tracking-widest mb-3">Localização Central</h3>
                    <p className="text-sm text-white/40 leading-relaxed">Fácil acesso e estacionamento conveniado para sua total comodidade.</p>
                  </div>
               </div>
            </section>
          </>
        )}
      </main>

      <Footer />

      <div className="fixed bottom-8 right-8 pointer-events-none opacity-20">
         <div className="w-16 h-16 border-2 border-gold rounded-full flex items-center justify-center animate-pulse">
            <span className="text-gold text-2xl">C</span>
         </div>
      </div>
    </div>
  );
};

export default App;
