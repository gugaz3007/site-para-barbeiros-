
import React, { useState } from 'react';
import { BookingStep, BookingState, Service, Professional } from '../types';
import StepIndicator from './StepIndicator';

interface BookingProcessProps {
  services: Service[];
  professionals: Professional[];
  timeSlots: string[];
  availableDays: number[];
}

const BookingProcess: React.FC<BookingProcessProps> = ({ services, professionals, timeSlots, availableDays }) => {
  const [step, setStep] = useState<BookingStep>(BookingStep.Service);
  const [selection, setSelection] = useState<BookingState>({
    service: null,
    professional: null,
    date: null,
    time: null,
  });

  const nextStep = () => {
    if (step < BookingStep.Confirmation) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > BookingStep.Service) setStep(step - 1);
  };

  const selectService = (s: Service) => {
    setSelection(prev => ({ ...prev, service: s }));
    nextStep();
  };

  const selectProfessional = (p: Professional) => {
    setSelection(prev => ({ ...prev, professional: p }));
    nextStep();
  };

  const handleConfirm = () => {
    if (!selection.service || !selection.professional || !selection.date || !selection.time) return;

    const phoneNumber = '5531971553033';
    
    const message = `Olá! Gostaria de confirmar meu agendamento na *Barbearia O Cavaleiro*.

*Serviço:* ${selection.service.name}
*Profissional:* ${selection.professional.name}
*Data:* ${selection.date.toLocaleDateString('pt-BR')}
*Horário:* ${selection.time}
*Valor:* R$ ${selection.service.price},00

Aguardo a confirmação!`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
  };

  const isDateAvailable = (dayNumber: number) => {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    const date = new Date(year, month, dayNumber);
    const dayOfWeek = date.getDay();
    
    const isWeekDayAvailable = availableDays.includes(dayOfWeek);
    const today = now.getDate();
    const isPast = dayNumber < today;
    
    return isWeekDayAvailable && !isPast;
  };

  return (
    <div className="max-w-4xl mx-auto py-8 md:py-12 px-4 md:px-6">
      <div className="text-center mb-8 md:mb-12">
        <h2 className="text-2xl md:text-5xl font-serif text-gold uppercase tracking-widest mb-4">Agende seu Ritual</h2>
        <div className="w-16 md:w-24 h-px bg-gold mx-auto opacity-50"></div>
      </div>

      <div className="bg-[#121212] border-2 border-gold/20 p-4 md:p-8 rounded-lg shadow-2xl relative">
        <div className="absolute inset-1 border border-gold/10 pointer-events-none rounded-sm"></div>
        
        <StepIndicator currentStep={step} />

        <div className="mt-6 md:mt-8 min-h-[350px]">
          {step === BookingStep.Service && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
              {services.map((s) => (
                <button
                  key={s.id}
                  onClick={() => selectService(s)}
                  className={`flex flex-col items-center p-4 md:p-6 border transition-all duration-300 group
                    ${selection.service?.id === s.id ? 'border-gold bg-gold/5 shadow-gold' : 'border-white/10 hover:border-gold/50 bg-[#1a1a1a]'}
                  `}
                >
                  <span className="text-3xl md:text-4xl mb-3 md:mb-4 group-hover:scale-110 transition-transform">{s.icon}</span>
                  <h3 className="text-base md:text-lg font-serif text-gold uppercase tracking-wider">{s.name}</h3>
                  <p className="text-[10px] md:text-xs text-white/40 mb-3 md:mb-4 mt-1 md:mt-2 line-clamp-2">{s.description}</p>
                  <div className="w-full flex justify-between items-center pt-3 md:pt-4 border-t border-white/5">
                     <span className="text-[10px] md:text-xs text-white/60">{s.duration} min</span>
                     <span className="text-base md:text-lg font-bold text-gold">R$ {s.price},00</span>
                  </div>
                </button>
              ))}
            </div>
          )}

          {step === BookingStep.Professional && (
            <div className="flex flex-col gap-6">
               <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
                {professionals.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => selectProfessional(p)}
                    className={`flex flex-col items-center p-4 md:p-6 border transition-all duration-300
                      ${selection.professional?.id === p.id ? 'border-gold bg-gold/5 shadow-gold' : 'border-white/10 hover:border-gold/50 bg-[#1a1a1a]'}
                    `}
                  >
                    <img src={p.image} alt={p.name} className="w-16 h-16 md:w-20 md:h-20 rounded-full mb-3 md:mb-4 object-cover border-2 border-gold/30" />
                    <h3 className="text-sm md:text-md font-serif text-gold uppercase">{p.name}</h3>
                    <p className="text-[10px] md:text-xs text-white/40">{p.role}</p>
                    <div className="mt-2 text-gold/80 text-[10px] md:text-xs">
                       {"★".repeat(Math.floor(p.rating))} {p.rating.toFixed(1)}
                    </div>
                  </button>
                ))}
              </div>
              <button onClick={prevStep} className="text-[10px] md:text-xs text-white/40 hover:text-gold uppercase tracking-widest mt-2 self-center md:self-start">← Voltar</button>
            </div>
          )}

          {step === BookingStep.DateTime && (
            <div className="flex flex-col gap-6 md:gap-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
                <div className="bg-[#1a1a1a] p-4 md:p-6 border border-white/10 rounded">
                   <h4 className="text-[10px] md:text-xs text-gold uppercase tracking-widest mb-4 border-b border-gold/20 pb-2">Selecionar Data</h4>
                   <div className="grid grid-cols-7 gap-1 text-center text-[8px] md:text-[10px] text-white/30 uppercase mb-4">
                      <span>D</span><span>S</span><span>T</span><span>Q</span><span>Q</span><span>S</span><span>S</span>
                   </div>
                   <div className="grid grid-cols-7 gap-1">
                      {Array.from({ length: 31 }).map((_, i) => {
                        const dayNum = i + 1;
                        const available = isDateAvailable(dayNum);
                        return (
                          <button
                            key={i}
                            disabled={!available}
                            onClick={() => setSelection(prev => ({ ...prev, date: new Date(new Date().getFullYear(), new Date().getMonth(), dayNum) }))}
                            className={`p-1.5 md:p-2 rounded text-xs md:text-sm transition-colors
                              ${!available ? 'text-white/5 bg-black/20 cursor-not-allowed line-through' : (selection.date?.getDate() === dayNum ? 'bg-gold text-black font-bold' : 'hover:bg-gold/10 text-white/70')}
                            `}
                          >
                            {dayNum}
                          </button>
                        );
                      })}
                   </div>
                </div>
                <div className="bg-[#1a1a1a] p-4 md:p-6 border border-white/10 rounded">
                   <h4 className="text-[10px] md:text-xs text-gold uppercase tracking-widest mb-4 border-b border-gold/20 pb-2">Horários Disponíveis</h4>
                   <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2 md:gap-3">
                      {timeSlots.map((slot) => (
                        <button
                          key={slot}
                          onClick={() => setSelection(prev => ({ ...prev, time: slot }))}
                          className={`p-2.5 md:p-3 text-[10px] md:text-xs border transition-all
                            ${selection.time === slot ? 'bg-gold text-black font-bold border-gold' : 'border-gold/30 text-white/70 hover:border-gold'}
                          `}
                        >
                          {slot}
                        </button>
                      ))}
                   </div>
                </div>
              </div>
              <div className="flex justify-between items-center mt-2">
                <button onClick={prevStep} className="text-[10px] md:text-xs text-white/40 hover:text-gold uppercase tracking-widest">← Voltar</button>
                <button 
                  disabled={!selection.date || !selection.time}
                  onClick={nextStep}
                  className={`px-6 md:px-8 py-2.5 md:py-3 text-[10px] md:text-xs font-bold uppercase tracking-widest transition-all
                    ${selection.date && selection.time ? 'bg-gold text-black hover:scale-105' : 'bg-white/5 text-white/20 cursor-not-allowed'}
                  `}
                >
                  Continuar
                </button>
              </div>
            </div>
          )}

          {step === BookingStep.Confirmation && (
            <div className="flex flex-col gap-6 md:gap-8">
              <div className="border border-gold/30 bg-[#1a1a1a] p-5 md:p-8 rounded-lg">
                <h3 className="text-lg md:text-xl font-serif text-gold uppercase tracking-widest mb-4 md:mb-6 text-center">Resumo do Ritual</h3>
                <div className="space-y-3 md:space-y-4 text-xs md:text-sm">
                  <div className="flex justify-between pb-1.5 md:pb-2 border-b border-white/5">
                    <span className="text-white/40">Serviço:</span>
                    <span className="text-gold font-bold">{selection.service?.name}</span>
                  </div>
                  <div className="flex justify-between pb-1.5 md:pb-2 border-b border-white/5">
                    <span className="text-white/40">Profissional:</span>
                    <span className="text-white">{selection.professional?.name}</span>
                  </div>
                  <div className="flex justify-between pb-1.5 md:pb-2 border-b border-white/5">
                    <span className="text-white/40">Data & Hora:</span>
                    <span className="text-white">{selection.date?.toLocaleDateString()} às {selection.time}</span>
                  </div>
                  <div className="flex justify-between pt-3 md:pt-4 text-base md:text-lg">
                    <span className="text-gold font-serif">Total:</span>
                    <span className="text-gold font-bold">R$ {selection.service?.price},00</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <button 
                  onClick={handleConfirm}
                  className="w-full bg-gold py-3 md:py-4 text-black font-bold uppercase tracking-[0.2em] text-[11px] md:text-sm hover:brightness-110 shadow-lg shadow-gold/20 transition-all flex items-center justify-center gap-2 md:gap-3"
                >
                  <svg className="w-4 h-4 md:w-5 md:h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.407 3.482s3.479 5.229 3.48 8.408c-.003 6.557-5.338 11.892-11.893 11.892-2.011-.001-3.986-.511-5.741-1.478l-6.336 1.7zm6.3-4.032c1.549.921 3.42 1.408 5.327 1.409 5.623 0 10.198-4.576 10.201-10.2s-4.574-10.199-10.2-10.199c-5.626 0-10.201 4.576-10.201 10.2 0 1.996.58 3.93 1.677 5.589l-1.042 3.806 3.938-1.033zm11.233-5.361c-.328-.164-1.94-.957-2.241-1.066-.301-.109-.519-.164-.738.164-.219.328-.848 1.066-1.039 1.284-.191.219-.382.246-.71.082-.328-.164-1.386-.511-2.64-1.629-.974-.869-1.631-1.941-1.822-2.269-.191-.328-.02-.505.144-.668.148-.147.328-.382.492-.574.164-.191.219-.328.328-.546.109-.219.055-.41-.027-.574-.082-.164-.738-1.776-1.011-2.432-.266-.637-.537-.55-.738-.56l-.629-.01c-.219 0-.574.082-.874.41-.3.328-1.148 1.12-1.148 2.732 0 1.612 1.175 3.169 1.339 3.388.164.219 2.312 3.53 5.599 4.953.782.339 1.393.541 1.87.692.785.249 1.5.214 2.065.129.63-.095 1.94-.792 2.213-1.557.273-.765.273-1.421.191-1.557-.082-.136-.3-.218-.628-.382z"/>
                  </svg>
                  Confirmar Agendamento
                </button>
                <button onClick={prevStep} className="text-[10px] md:text-xs text-white/40 hover:text-gold uppercase tracking-widest text-center py-2">Corrigir Informações</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingProcess;
