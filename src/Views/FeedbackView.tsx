import React from 'react';
import { Search, Bell, User, Settings, Star, UserCircle2 } from 'lucide-react';
import { useFeedbackStore } from '../Store/feedbackStore';
import { cn } from '../utils';

const FeedbackView: React.FC = () => {
  const { feedbacks, getAverageRating } = useFeedbackStore();

  return (
    <div className="flex flex-col min-h-screen p-10 bg-neutral-bg font-sans overflow-hidden relative">
      {/* Header */}
      <header className="flex justify-between items-center mb-10 w-full shrink-0">
        <div className="relative w-[340px]">
           <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
           <input 
            type="text" 
            placeholder="Search feedback..." 
            className="w-full pl-12 pr-4 py-2.5 bg-[#E0E0E0] border-none outline-none rounded-2xl text-[14px]"
          />
        </div>
        
        <div className="flex items-center gap-10">
          <div className="text-center">
            <p className="text-[14px] font-extrabold leading-tight">Monday, Oct 24</p>
            <p className="text-[12px] text-text-muted mt-0.5 font-medium">12:45 PM • Shift #42</p>
          </div>
          <div className="flex gap-4">
             <button className="p-3 bg-white/50 rounded-2xl text-text-main"><Bell size={20} /></button>
             <button className="p-3 bg-white/50 rounded-2xl text-text-main"><User size={20} /></button>
             <button className="p-3 bg-white/50 rounded-2xl text-text-main"><Settings size={20} /></button>
          </div>
        </div>
      </header>

      {/* Page Title */}
      <div className="mb-10">
         <h1 className="text-[40px] font-extrabold font-display leading-tight">Feedback History</h1>
         <p className="text-[14px] text-text-muted font-medium italic opacity-80 mt-1">Reviewing recent guest submissions for table 4 & 12.</p>
      </div>

      <div className="flex-1 grid grid-cols-12 gap-8 overflow-hidden pb-10">
        {/* Left Column: Recent Ratings List */}
        <div className="col-span-8 bg-white rounded-[48px] p-10 border border-text-main/5 flex flex-col overflow-hidden shadow-sm">
           <h3 className="text-[20px] font-extrabold font-display mb-8">Recent Ratings</h3>
           
           <div className="flex-1 overflow-auto space-y-4 pr-2 -mr-2">
             {feedbacks.length === 0 ? (
               <div className="text-center py-20 text-text-muted italic opacity-40">No reviews yet today</div>
             ) : (
               feedbacks.map((fb, idx) => (
                 <div key={fb.id} className="flex items-center justify-between p-6 bg-[#F9F9F9] rounded-[32px] hover:bg-primary-mint/5 transition-all">
                    <div className="flex items-center gap-5">
                       <div className="w-12 h-12 bg-primary-mint rounded-2xl flex items-center justify-center text-primary-dark">
                          <UserCircle2 size={32} strokeWidth={1.5} />
                       </div>
                       <div>
                          <div className="flex items-center gap-2">
                             <p className="font-extrabold text-[16px]">Table {fb.tableId} - {fb.guestName}</p>
                             {/* Optional badge for specific reviews */}
                          </div>
                          <p className="text-[12px] text-text-muted font-bold opacity-60">10 minutes ago</p>
                       </div>
                    </div>
                    
                    <div className="flex gap-1 pr-4">
                       {[1, 2, 3, 4, 5].map(s => (
                         <Star 
                          key={s} 
                          size={18} 
                          fill={fb.rating >= s ? "#C9A100" : "none" } 
                          className={fb.rating >= s ? "text-[#C9A100]" : "text-[#E0E0E0]"} 
                          strokeWidth={2.5}
                         />
                       ))}
                    </div>
                 </div>
               ))
             )}
           </div>
        </div>

        {/* Right Column: Average Stats */}
        <div className="col-span-4 space-y-8">
           <div className="bg-white p-10 rounded-[48px] border border-text-main/5 flex flex-col items-center justify-center text-center shadow-sm">
              <h3 className="text-[120px] font-extrabold font-display leading-none text-primary-dark">{getAverageRating()}</h3>
              <p className="text-[20px] font-extrabold font-display mt-2 mb-1">Average Rating</p>
              <p className="text-[14px] text-text-muted font-bold italic opacity-60">Based on {feedbacks.length} reviews today</p>
           </div>
           
           <div className="bg-primary-mint p-10 rounded-[48px] shadow-neubrutalism border-4 border-text-main/10 flex flex-col items-start">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-6 text-primary-dark shadow-sm">
                 <Star size={32} strokeWidth={2.5} />
              </div>
              <h3 className="text-[24px] font-extrabold font-display text-text-main mb-3 italic">Did you know?</h3>
              <p className="text-[14px] font-bold text-text-main/70 leading-relaxed italic">Most positive ratings coming from guests who ordered the <span className="text-primary-dark font-extrabold">Salmon Fillet</span>.</p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default FeedbackView;
