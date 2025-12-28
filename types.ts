
export enum BookingStep {
  Service = 1,
  Professional = 2,
  DateTime = 3,
  Confirmation = 4
}

export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: number; // in minutes
  icon: string;
}

export interface Professional {
  id: string;
  name: string;
  role: string;
  image: string;
  rating: number;
}

export interface BookingState {
  service: Service | null;
  professional: Professional | null;
  date: Date | null;
  time: string | null;
}
