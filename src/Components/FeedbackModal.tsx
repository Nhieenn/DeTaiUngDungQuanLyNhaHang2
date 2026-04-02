import React, { useState } from 'react';
import { Star, Smile, X } from 'lucide-react';
import { useFeedbackStore } from '../Store/feedbackStore';
import { cn } from '../utils';

interface FeedbackModalProps {
  tableId?: string;
  onClose: () => void;
}

const FeedbackModal: React.FC<FeedbackModalProps> = ({ tableId = '12', onClose }) => {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const { addFeedback } = useFeedbackStore();

  const handleSubmit = () => {
    if (rating === 0) return;
    addFeedback({
      guestName: 'Anonymous',
      tableId,
      rating,
      comment
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/40 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-[580px] rounded-[48px] overflow-hidden shadow-2xl relative animate-in zoom-in-95 duration-300">
        <div className="absolute top-0 left-0 w-full h-2 bg-primary-mint"></div>
        
        <div className="p-12 pb-10 flex flex-col items-center">
          <div className="w-20 h-20 bg-neutral-bg rounded-[28px] flex items-center justify-center text-primary-dark mb-10 shadow-sm">
            <Smile size={40} strokeWidth={2.5} />
          </div>

          <h2 className="text-[36px] font-extrabold font-display leading-tight mb-3 text-text-main">How was your experience?</h2>
          <p className="text-[14px] text-text-muted font-bold italic opacity-70 mb-10">Your feedback helps us grow and serve you better.</p>

          {/* Star Rating */}
          <div className="flex gap-4 mb-12">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                onClick={() => setRating(star)}
                className="transition-all active:scale-90"
              >
                <Star 
                  size={48} 
                  fill={(hoverRating || rating) >= star ? "#FFCE00" : "none"} 
                  className={cn(
                    "transition-colors",
                    (hoverRating || rating) >= star ? "text-[#FFCE00]" : "text-neutral-sidebar/80"
                  )}
                  strokeWidth={2.5}
                />
              </button>
            ))}
          </div>

          {/* Comment Field */}
          <div className="w-full space-y-4 mb-10">
            <label className="text-[12px] font-extrabold uppercase tracking-widest text-text-muted block ml-2">Share your thoughts</label>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Tell us more about your visit..."
              rows={4}
              className="w-full bg-[#E0E0E0]/60 border-2 border-transparent px-8 py-5 rounded-[32px] text-[16px] font-bold italic outline-none transition-all focus:bg-white focus:border-primary-mint resize-none"
            />
          </div>

          {/* Actions */}
          <button
            onClick={handleSubmit}
            disabled={rating === 0}
            className="w-full bg-primary-dark text-white py-6 rounded-3xl font-extrabold text-[20px] shadow-neubrutalism hover:bg-primary-mint hover:text-text-main transition-all disabled:opacity-30 disabled:grayscale"
          >
            Submit Feedback
          </button>
          
          <button 
            onClick={onClose}
            className="mt-6 text-[14px] font-extrabold text-text-muted hover:text-text-main transition-all italic opacity-60"
          >
            Skip for now
          </button>
        </div>
      </div>
    </div>
  );
};

export default FeedbackModal;
