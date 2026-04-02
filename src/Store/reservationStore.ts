import { create } from 'zustand'

export interface IReservation {
  id: string;
  guestName: string;
  pax: number;
  date: string; // ISO format
  time: string; // e.g. "19:00"
  notes?: string;
  status: 'Pending' | 'Confirmed' | 'Seated' | 'Cancelled';
}

interface ReservationState {
  reservations: IReservation[];
  selectedDate: Date;
  selectedSlot: string | null;
  setSelectedDate: (date: Date) => void;
  setSelectedSlot: (slot: string | null) => void;
  addReservation: (reservation: Omit<IReservation, 'id' | 'status'>) => void;
  cancelReservation: (id: string) => void;
}

export const useReservationStore = create<ReservationState>((set) => ({
  reservations: [
    // Mocking some existing reservations
    { id: '1', guestName: 'Julianne Moore', pax: 2, date: new Date().toISOString(), time: '19:00', status: 'Confirmed' },
  ],
  selectedDate: new Date(),
  selectedSlot: '19:00',

  setSelectedDate: (date) => set({ selectedDate: date }),
  setSelectedSlot: (slot) => set({ selectedSlot: slot }),

  addReservation: (res) => set((state) => ({
    reservations: [
      ...state.reservations,
      { ...res, id: Math.random().toString(36).substr(2, 9), status: 'Confirmed' }
    ]
  })),

  cancelReservation: (id) => set((state) => ({
    reservations: state.reservations.filter(r => r.id !== id)
  })),
}))
