
import React from 'react';
import { Service, Professional } from './types';

export const SERVICES: Service[] = [
  {
    id: 's1',
    name: 'Corte Clássico',
    description: 'Corte tradicional com acabamento fino e lavagem.',
    price: 60,
    duration: 45,
    icon: '✂️'
  },
  {
    id: 's2',
    name: 'Barba Imperial',
    description: 'Design de barba com toalha quente e óleos essenciais.',
    price: 50,
    duration: 30,
    icon: '🪒'
  },
  {
    id: 's3',
    name: 'Combo Cavaleiro',
    description: 'O ritual completo: Corte + Barba + Hidratação.',
    price: 100,
    duration: 90,
    icon: '👑'
  },
  {
    id: 's4',
    name: 'Limpeza de Pele',
    description: 'Remoção de impurezas e revitalização facial.',
    price: 45,
    duration: 30,
    icon: '✨'
  }
];

export const PROFESSIONALS: Professional[] = [
  {
    id: 'p1',
    name: 'Arthur Pendragon',
    role: 'Master Barber',
    image: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=200&h=200&fit=crop',
    rating: 5.0
  },
  {
    id: 'p2',
    name: 'Marcus Aurelius',
    role: 'Senior Stylist',
    image: 'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=200&h=200&fit=crop',
    rating: 4.9
  },
  {
    id: 'p3',
    name: 'Lancelot Silva',
    role: 'Barber Specialist',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
    rating: 4.8
  }
];

export const TIME_SLOTS = [
  '09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'
];
