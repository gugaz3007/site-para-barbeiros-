
import React from 'react';
import { BookingStep } from '../types';

interface StepIndicatorProps {
  currentStep: BookingStep;
}

const StepIndicator: React.FC<StepIndicatorProps> = ({ currentStep }) => {
  const steps = [
    { id: BookingStep.Service, label: 'Serviço', fullLabel: '1. Serviço' },
    { id: BookingStep.Professional, label: 'Prof.', fullLabel: '2. Profissional' },
    { id: BookingStep.DateTime, label: 'Data', fullLabel: '3. Data' },
    { id: BookingStep.Confirmation, label: 'Conf.', fullLabel: '4. Confirmação' }
  ];

  return (
    <div className="flex w-full mb-8 items-stretch overflow-hidden border border-gold/30 rounded-md">
      {steps.map((step, index) => {
        const isActive = step.id === currentStep;
        const isPast = step.id < currentStep;

        return (
          <div 
            key={step.id} 
            className={`flex-1 text-center py-2.5 md:py-3 text-[9px] sm:text-xs md:text-sm font-medium transition-all duration-300 relative flex items-center justify-center
              ${isActive ? 'bg-gold text-black font-bold' : isPast ? 'bg-[#1a1a1a] text-gold' : 'bg-[#121212] text-white/40'}
              ${index !== steps.length - 1 ? 'border-r border-gold/20' : ''}
            `}
          >
            <span className="hidden sm:inline">{step.fullLabel}</span>
            <span className="sm:hidden">{step.label}</span>
            {isActive && index < steps.length - 1 && (
              <div className="absolute top-0 -right-4 bottom-0 w-4 z-10 overflow-hidden pointer-events-none hidden md:block">
                 <div className="h-full w-full bg-gold transform skew-x-[30deg] origin-left"></div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default StepIndicator;
