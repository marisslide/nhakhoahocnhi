import React, { useState } from 'react';
import { GuideMood } from '../types';
import { MessageCircle, Sparkles, X } from 'lucide-react';
import { mamXanhGuideImg } from '../assets/images';

interface GuideBuddyProps {
  mood: GuideMood;
  message: string;
  studentName?: string;
  compact?: boolean;
}

export const MamXanhGuide: React.FC<GuideBuddyProps> = ({
  mood,
  message,
  studentName,
  compact = false,
}) => {
  const [imgError, setImgError] = useState(false);
  const [minimized, setMinimized] = useState(false);

  const moodConfig: Record<
    GuideMood,
    { label: string; ring: string; bg: string }
  > = {
    happy: {
      label: 'Bé Mầm Xanh',
      ring: 'ring-[#55B85A]',
      bg: 'bg-[#55B85A]',
    },
    thinking: {
      label: 'Bé Mầm Xanh đang suy nghĩ',
      ring: 'ring-[#45B7E8]',
      bg: 'bg-[#45B7E8]',
    },
    cheering: {
      label: 'Tuyệt vời!',
      ring: 'ring-[#FFD34E]',
      bg: 'bg-[#FFD34E]',
    },
    encouraging: {
      label: 'Cùng thử lại nhé!',
      ring: 'ring-[#FF9848]',
      bg: 'bg-[#FF9848]',
    },
    celebrating: {
      label: 'Chúc mừng em!',
      ring: 'ring-[#A78BFA]',
      bg: 'bg-[#A78BFA]',
    },
  };

  const active = moodConfig[mood];

  if (compact) {
    return (
      <div className="flex items-center gap-3.5 bg-[#FFFDF4] border border-[#E8E2C8] rounded-2xl p-3.5 shadow-sm h-full">
        <div
          className={`relative w-14 h-14 shrink-0 rounded-2xl overflow-hidden ring-2 ${active.ring} bg-[#EBF7EC]`}
        >
          {!imgError ? (
            <img
              src={mamXanhGuideImg}
              alt="Nhân vật hướng dẫn Bé Mầm Xanh"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover object-top"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-[#55B85A]/15 text-[#2E7D32] font-display font-bold text-lg">
              MX
            </div>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold text-[#3C8E40]">
            {active.label}
            {studentName ? ` · Gửi ${studentName}` : ''}
          </p>
          <p className="text-sm font-medium text-slate-800 leading-snug mt-0.5">
            “{message}”
          </p>
        </div>
      </div>
    );
  }

  if (minimized) {
    return (
      <button
        type="button"
        onClick={() => setMinimized(false)}
        className="no-print fixed bottom-3 right-3 sm:bottom-4 sm:right-4 z-40 flex items-center gap-2 bg-white border border-[#E8E2C8] rounded-2xl px-3.5 py-2 shadow-lg hover:scale-105 transition-transform focus-visible:outline-2 focus-visible:outline-[#55B85A]"
        aria-label="Mở lời hướng dẫn của Bé Mầm Xanh"
      >
        <MessageCircle className="w-4 h-4 text-[#55B85A]" />
        <span className="text-xs sm:text-sm font-semibold text-slate-800 whitespace-nowrap">
          Bé Mầm Xanh
        </span>
      </button>
    );
  }

  return (
    <aside
      aria-label="Hướng dẫn từ Bé Mầm Xanh"
      className="no-print fixed bottom-3 right-3 sm:bottom-4 sm:right-4 z-40 max-w-[290px] sm:max-w-xs bg-white/95 backdrop-blur border border-[#E8E2C8] rounded-2xl p-3 shadow-xl transition-transform duration-200"
    >
      <div className="flex items-start gap-2.5">
        <div
          className={`relative w-12 h-12 shrink-0 rounded-xl overflow-hidden ring-2 ${active.ring} bg-[#EBF7EC] ${
            mood === 'cheering' || mood === 'celebrating' ? 'animate-float-slow' : ''
          }`}
        >
          {!imgError ? (
            <img
              src={mamXanhGuideImg}
              alt="Bé Mầm Xanh"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover object-top"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-[#55B85A]/15 text-[#2E7D32] font-display font-bold">
              MX
            </div>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-[#3C8E40] truncate">
              {active.label}
            </span>
            <button
              type="button"
              onClick={() => setMinimized(true)}
              className="p-0.5 text-slate-400 hover:text-slate-600 rounded-lg"
              aria-label="Thu gọn Bé Mầm Xanh"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="text-xs sm:text-sm text-slate-800 font-medium leading-snug mt-0.5">
            “{message}”
          </p>
        </div>
      </div>
    </aside>
  );
};

export const BeeAnnouncer: React.FC<{ text: string }> = ({ text }) => (
  <div className="flex items-center gap-3 bg-[#FFF8DC] border border-[#F5D76E] rounded-2xl px-3.5 py-3 h-full">
    <svg
      viewBox="0 0 64 64"
      className="w-11 h-11 shrink-0 animate-float-slow"
      aria-hidden="true"
    >
      <ellipse cx="24" cy="18" rx="10" ry="7" fill="#E0F2FE" stroke="#7DD3FC" strokeWidth="2" />
      <ellipse cx="40" cy="18" rx="10" ry="7" fill="#E0F2FE" stroke="#7DD3FC" strokeWidth="2" />
      <ellipse cx="32" cy="36" rx="18" ry="15" fill="#FFD34E" stroke="#92400E" strokeWidth="2" />
      <path d="M22 25 Q32 23 42 25" stroke="#451A03" strokeWidth="4" fill="none" />
      <path d="M18 35 Q32 33 46 35" stroke="#451A03" strokeWidth="4" fill="none" />
      <path d="M23 44 Q32 42 41 44" stroke="#451A03" strokeWidth="3.5" fill="none" />
      <circle cx="26" cy="32" r="2.6" fill="#1E293B" />
      <circle cx="38" cy="32" r="2.6" fill="#1E293B" />
      <path d="M29 38 Q32 41 35 38" stroke="#1E293B" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
    <div className="min-w-0">
      <p className="text-xs font-bold text-[#9A6700]">Bạn Ong Vàng báo tin</p>
      <p className="text-sm font-medium text-slate-800">{text}</p>
    </div>
  </div>
);

export const RewardBurst: React.FC<{
  show: boolean;
  label?: string;
}> = ({ show, label = '+10 điểm' }) => {
  if (!show) return null;
  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center"
    >
      <div className="animate-star-rise flex items-center gap-2 bg-[#FFD34E] text-slate-900 font-display font-extrabold text-xl px-6 py-3 rounded-2xl shadow-xl border-2 border-white">
        <Sparkles className="w-6 h-6 text-amber-800" />
        <span>{label}</span>
      </div>
    </div>
  );
};
