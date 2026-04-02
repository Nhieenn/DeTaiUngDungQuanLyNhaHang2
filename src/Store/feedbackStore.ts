import { create } from 'zustand'

export interface IFeedback {
  id: string;
  guestName: string;
  tableId: string;
  rating: number;
  comment: string;
  timestamp: string;
}

interface FeedbackState {
  feedbacks: IFeedback[];
  showModal: boolean;
  addFeedback: (feedback: Omit<IFeedback, 'id' | 'timestamp'>) => void;
  setShowModal: (show: boolean) => void;
  getAverageRating: () => number;
}

export const useFeedbackStore = create<FeedbackState>((set, get) => ({
  feedbacks: [
    { id: 'f-1', guestName: 'Sarah J.', tableId: '12', rating: 5, comment: 'Great service and food!', timestamp: new Date(Date.now() - 10 * 60000).toISOString() },
  ],
  showModal: false,

  setShowModal: (show) => set({ showModal: show }),

  addFeedback: (fb) => set((state) => ({
    feedbacks: [
      { ...fb, id: Math.random().toString(36).substr(2, 9), timestamp: new Date().toISOString() },
      ...state.feedbacks
    ]
  })),

  getAverageRating: () => {
    const fbs = get().feedbacks;
    if (fbs.length === 0) return 0;
    const total = fbs.reduce((sum, f) => sum + f.rating, 0);
    return Math.round((total / fbs.length) * 10) / 10;
  }
}))
