
import React, { useState } from 'react';
import { Service, Professional } from '../types';

interface AdminPanelProps {
  initialServices: Service[];
  initialProfessionals: Professional[];
  initialTimeSlots: string[];
  initialAvailableDays: number[];
  onSave: (s: Service[], p: Professional[], t: string[], d: number[]) => boolean;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ 
  initialServices, initialProfessionals, initialTimeSlots, initialAvailableDays,
  onSave
}) => {
  const [activeTab, setActiveTab] = useState<'services' | 'professionals' | 'schedule'>('services');
  const [services, setServices] = useState<Service[]>(initialServices);
  const [professionals, setProfessionals] = useState<Professional[]>(initialProfessionals);
  const [timeSlots, setTimeSlots] = useState<string[]>(initialTimeSlots);
  const [availableDays, setAvailableDays] = useState<number[]>(initialAvailableDays);
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSaveAction = () => {
    setIsSaving(true);
    setTimeout(() => {
      onSave(services, professionals, timeSlots, availableDays);
      setIsSaving(false);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    }, 600);
  };

  const updateServiceField = (id: string, field: keyof Service, value: any) => {
    setServices(services.map(s => s.id === id ? { ...s, [field]: value } : s));
  };

  const addService = () => {
    const newService: Service = {
      id: `s${Date.now()}`,
      name: 'Novo Serviço',
      description: 'Descrição do serviço...',
      price: 0,
      duration: 30,
      icon: '✂️'
    };
    setServices([...services, newService]);
  };

  const removeService = (id: string) => {
    if (services.length <= 1) {
      alert("A barbearia deve ter pelo menos um serviço cadastrado.");
      return;
    }
    setServices(services.filter(s => s.id !== id));
  };

  const updateProfessionalField = (id: string, field: keyof Professional, value: any) => {
    setProfessionals(professionals.map(p => p.id === id ? { ...p, [field]: value } : p));
  };

  const handleFileChange = (proId: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        updateProfessionalField(proId, 'image', reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const clearProfessional = (id: string) => {
    setProfessionals(professionals.map(p => p.id === id ? { 
      ...p, 
      name: '', 
      role: '', 
      image: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=200&h=200&fit=crop'
    } : p));
  };

  const removeProfessional = (id: string) => {
    if (professionals.length <= 1) return;
    setProfessionals(professionals.filter(p => p.id !== id));
  };

  const addProfessional = () => {
    const newPro: Professional = {
      id: `p${Date.now()}`,
      name: 'Novo Barbeiro',
      role: 'Barbeiro',
      image: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=200&h=200&fit=crop',
      rating: 5.0
    };
    setProfessionals([...professionals, newPro]);
  };

  const toggleDay = (day: number) => {
    if (availableDays.includes(day)) {
      setAvailableDays(availableDays.filter(d => d !== day));
    } else {
      setAvailableDays([...availableDays, day].sort());
    }
  };

  const removeTimeSlot = (slot: string) => {
    setTimeSlots(timeSlots.filter(t => t !== slot));
  };

  const addTimeSlot = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newSlot = formData.get('newSlot') as string;
    if (newSlot && !timeSlots.includes(newSlot)) {
      setTimeSlots([...timeSlots, newSlot].sort());
      e.currentTarget.reset();
    }
  };

  const dayNames = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sab"];

  return (
    <div className="max-w-6xl mx-auto py-8 md:py-12 px-4 md:px-6 pb-32">
      <div className="text-center mb-8 md:mb-12">
        <h2 className="text-2xl md:text-3xl font-serif text-gold uppercase tracking-widest mb-2">Painel de Gestão</h2>
        <p className="text-[10px] text-white/40 uppercase tracking-widest">Controle total da barbearia</p>
      </div>

      <div className="bg-[#121212] border border-gold/20 rounded-lg overflow-hidden shadow-2xl relative">
        <div className="flex border-b border-gold/10 overflow-x-auto no-scrollbar">
          {(['services', 'professionals', 'schedule'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 min-w-[100px] py-4 text-[10px] md:text-xs font-bold uppercase tracking-widest transition-all whitespace-nowrap
                ${activeTab === tab ? 'bg-gold text-black' : 'text-white/60 hover:text-gold bg-[#1a1a1a]'}
              `}
            >
              {tab === 'services' ? 'Serviços' : tab === 'professionals' ? 'Equipe' : 'Agenda'}
            </button>
          ))}
        </div>

        <div className="p-4 md:p-8 min-h-[400px]">
          {activeTab === 'services' && (
            <div className="flex flex-col gap-6">
              <div className="grid grid-cols-1 gap-4">
                {services.map(service => (
                  <div key={service.id} className="bg-[#1a1a1a] p-4 md:p-6 border border-white/5 rounded-md grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 items-center group">
                    <div className="md:col-span-5">
                      <label className="text-[9px] text-gold uppercase mb-1 block">Nome do Serviço</label>
                      <input 
                        type="text" 
                        value={service.name} 
                        onChange={(e) => updateServiceField(service.id, 'name', e.target.value)}
                        className="w-full bg-black border border-gold/20 text-white p-2 text-xs md:text-sm focus:border-gold outline-none rounded"
                      />
                    </div>
                    <div className="grid grid-cols-2 md:col-span-4 gap-3">
                      <div>
                        <label className="text-[9px] text-gold uppercase mb-1 block">Preço (R$)</label>
                        <input 
                          type="number" 
                          value={service.price} 
                          onChange={(e) => updateServiceField(service.id, 'price', Number(e.target.value))}
                          className="w-full bg-black border border-gold/20 text-white p-2 text-xs md:text-sm focus:border-gold outline-none rounded"
                        />
                      </div>
                      <div>
                        <label className="text-[9px] text-gold uppercase mb-1 block">Duração (m)</label>
                        <input 
                          type="number" 
                          value={service.duration} 
                          onChange={(e) => updateServiceField(service.id, 'duration', Number(e.target.value))}
                          className="w-full bg-black border border-gold/20 text-white p-2 text-xs md:text-sm focus:border-gold outline-none rounded"
                        />
                      </div>
                    </div>
                    <div className="md:col-span-3 flex justify-end pt-2 md:pt-0">
                       <button 
                         onClick={() => removeService(service.id)}
                         className="w-full md:w-auto text-[9px] text-red-500/60 hover:text-red-500 uppercase tracking-widest px-3 py-2 border border-red-500/10 hover:border-red-500/50 rounded transition-all"
                       >
                         Remover
                       </button>
                    </div>
                    <div className="md:col-span-12">
                       <label className="text-[9px] text-gold/40 uppercase mb-1 block">Descrição</label>
                       <input 
                        type="text" 
                        value={service.description} 
                        onChange={(e) => updateServiceField(service.id, 'description', e.target.value)}
                        className="w-full bg-black/40 border border-white/5 text-white/60 p-2 text-[10px] md:text-xs focus:border-gold/30 outline-none rounded"
                      />
                    </div>
                  </div>
                ))}
              </div>
              <button 
                onClick={addService}
                className="w-full py-3 border-2 border-dashed border-gold/30 rounded-lg text-gold/60 hover:text-gold hover:border-gold hover:bg-gold/5 transition-all uppercase text-[10px] font-bold tracking-[0.2em]"
              >
                + Novo Serviço
              </button>
            </div>
          )}

          {activeTab === 'professionals' && (
            <div className="flex flex-col gap-6">
              <div className="grid grid-cols-1 gap-4">
                {professionals.map(pro => (
                  <div key={pro.id} className="bg-[#1a1a1a] p-4 md:p-6 border border-white/5 rounded-md grid grid-cols-1 md:grid-cols-12 gap-4 items-center group relative">
                    <div className="md:col-span-2 flex flex-col items-center gap-2">
                      <img src={pro.image} className="w-14 h-14 md:w-16 md:h-16 rounded-full border-2 border-gold/30 object-cover shadow-lg" alt={pro.name} />
                      <input 
                        type="file" 
                        accept="image/*" 
                        id={`file-pro-${pro.id}`} 
                        className="hidden" 
                        onChange={(e) => handleFileChange(pro.id, e)}
                      />
                      <label 
                        htmlFor={`file-pro-${pro.id}`}
                        className="text-[8px] text-gold/60 hover:text-gold uppercase tracking-tighter transition-colors cursor-pointer border border-gold/20 px-2 py-1 rounded hover:bg-gold/5"
                      >
                        Trocar
                      </label>
                    </div>

                    <div className="md:col-span-4">
                      <label className="text-[9px] text-gold uppercase mb-1 block">Nome</label>
                      <input 
                        type="text" 
                        value={pro.name} 
                        onChange={(e) => updateProfessionalField(pro.id, 'name', e.target.value)}
                        className="w-full bg-black border border-gold/20 text-white p-2 text-xs md:text-sm focus:border-gold outline-none rounded"
                      />
                    </div>

                    <div className="md:col-span-3">
                      <label className="text-[9px] text-gold uppercase mb-1 block">Cargo</label>
                      <input 
                        type="text" 
                        value={pro.role} 
                        onChange={(e) => updateProfessionalField(pro.id, 'role', e.target.value)}
                        className="w-full bg-black border border-gold/20 text-white p-2 text-xs md:text-sm focus:border-gold outline-none rounded"
                      />
                    </div>

                    <div className="md:col-span-3 flex flex-row md:flex-col gap-2">
                      <button 
                        onClick={() => clearProfessional(pro.id)}
                        className="flex-1 text-[8px] md:text-[9px] text-red-500/80 uppercase tracking-widest border border-red-900/30 px-2 py-2 rounded"
                      >
                        Limpar
                      </button>
                      <button 
                        onClick={() => removeProfessional(pro.id)}
                        className="flex-1 text-[8px] md:text-[9px] text-white/30 hover:text-red-400 uppercase tracking-widest px-2 py-2"
                      >
                        Excluir
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <button 
                onClick={addProfessional}
                className="w-full py-3 border-2 border-dashed border-gold/30 rounded-lg text-gold/60 hover:text-gold hover:border-gold hover:bg-gold/5 transition-all uppercase text-[10px] font-bold tracking-[0.2em]"
              >
                + Novo Profissional
              </button>
            </div>
          )}

          {activeTab === 'schedule' && (
            <div className="flex flex-col gap-6">
              <div className="bg-[#1a1a1a] p-4 md:p-6 border border-white/5 rounded-md">
                <h3 className="text-gold font-serif uppercase mb-4 text-[11px] md:text-sm tracking-widest">Dias de Funcionamento</h3>
                <div className="grid grid-cols-4 sm:grid-cols-7 gap-1 md:gap-2 mb-2">
                  {dayNames.map((name, index) => {
                    const isActive = availableDays.includes(index);
                    return (
                      <button
                        key={name}
                        onClick={() => toggleDay(index)}
                        className={`py-2.5 text-[9px] md:text-[10px] font-bold uppercase transition-all border
                          ${isActive ? 'bg-gold text-black border-gold' : 'bg-black text-white/40 border-gold/10'}
                        `}
                      >
                        {name}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="bg-[#1a1a1a] p-4 md:p-6 border border-white/5 rounded-md">
                <h3 className="text-gold font-serif uppercase mb-4 text-[11px] md:text-sm tracking-widest">Horários</h3>
                <div className="flex flex-wrap gap-1.5 md:gap-2 mb-4">
                  {timeSlots.map(slot => (
                    <div key={slot} className="flex items-center gap-1.5 bg-black border border-gold/30 px-2 py-1.5 rounded">
                      <span className="text-white text-[10px] md:text-xs font-bold">{slot}</span>
                      <button onClick={() => removeTimeSlot(slot)} className="text-white/30 text-[9px]">✕</button>
                    </div>
                  ))}
                </div>
                <form onSubmit={addTimeSlot} className="flex gap-2">
                  <input name="newSlot" type="time" className="bg-black border border-gold/20 text-white p-2 text-xs focus:border-gold outline-none rounded flex-grow" />
                  <button type="submit" className="bg-gold text-black text-[9px] font-bold uppercase px-3 rounded tracking-widest whitespace-nowrap">Add</button>
                </form>
              </div>
            </div>
          )}
        </div>

        {/* Floating/Sticky Save Bar */}
        <div className="bg-black/90 backdrop-blur-md p-4 md:p-6 border-t border-gold/20 flex flex-col md:flex-row items-center justify-between gap-3 sticky bottom-0 z-30">
          <div className="text-white/40 text-[9px] md:text-[10px] uppercase tracking-widest text-center md:text-left">
            {showSuccess ? (
              <span className="text-green-500 font-bold flex items-center gap-2 animate-pulse">
                ✓ Alterações salvas com sucesso
              </span>
            ) : (
              <span>Clique para aplicar no site principal</span>
            )}
          </div>
          <button 
            onClick={handleSaveAction}
            disabled={isSaving}
            className={`w-full md:w-auto min-w-[200px] py-3 md:py-4 bg-gold text-black font-bold uppercase tracking-[0.2em] text-xs md:text-sm hover:scale-105 transition-all shadow-lg shadow-gold/20 flex items-center justify-center
              ${isSaving ? 'opacity-70 cursor-wait' : ''}
            `}
          >
            {isSaving ? 'SALVANDO...' : 'SALVAR ALTERAÇÕES'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
