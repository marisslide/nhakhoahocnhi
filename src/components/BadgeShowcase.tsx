import React from 'react';
import { Award, CheckCircle2 } from 'lucide-react';
import { BADGES } from '../data/curriculum';

export const BadgeChipIcon: React.FC<{
  badgeId: string;
  unlocked: boolean;
}> = ({ badgeId, unlocked }) => {
  const badge = BADGES.find((b) => b.id === badgeId);
  if (!badge) return null;

  return (
    <div
      className={`rounded-2xl border p-3.5 transition-all flex items-start gap-3 h-full ${
        unlocked
          ? 'bg-white border-[#E8E2C8] shadow-sm'
          : 'bg-slate-50/70 border-slate-200 opacity-65'
      }`}
    >
      <div
        style={{ backgroundColor: unlocked ? badge.color : '#CBD5E1' }}
        className="w-10 h-10 rounded-xl shrink-0 flex items-center justify-center text-white shadow-inner"
      >
        <Award className="w-5 h-5" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          <p className="font-display font-bold text-sm text-slate-900 leading-tight">
            {badge.title}
          </p>
          {unlocked && <CheckCircle2 className="w-4 h-4 text-[#55B85A] shrink-0" />}
        </div>
        <p className="text-xs text-slate-600 mt-1 leading-snug">
          {badge.description}
        </p>
      </div>
    </div>
  );
};
