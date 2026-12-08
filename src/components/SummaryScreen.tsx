import React from 'react';
import {
  Award,
  CheckCircle2,
  ClipboardList,
  Home,
  RotateCcw,
  Star,
  Trophy,
} from 'lucide-react';
import { BADGES } from '../data/curriculum';
import { LearningProgress } from '../types';
import { BadgeChipIcon } from './BadgeShowcase';
import { MamXanhGuide } from './CharacterWidgets';

interface SummaryScreenProps {
  progress: LearningProgress;
  totalTasks: number;
  onExploreAgain: () => void;
  onViewWorkshop: () => void;
  onBackHome: () => void;
}

export const SummaryScreen: React.FC<SummaryScreenProps> = ({
  progress,
  totalTasks,
  onExploreAgain,
  onViewWorkshop,
  onBackHome,
}) => {
  return (
    <section className="space-y-5">
      <div className="bg-white border border-[#E8E2C8] rounded-3xl p-5 sm:p-6 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center gap-4">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#FFF8DC] border-2 border-[#FFD34E] text-[#D97706] shrink-0">
              <Trophy className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
                CHÚC MỪNG NHÀ KHOA HỌC NHÍ!
              </h2>
              <p className="text-sm sm:text-base font-semibold text-[#2E7D32] mt-0.5">
                Học sinh: {progress.studentName || 'Nhà khoa học nhí'}
              </p>
            </div>
          </div>

          <MamXanhGuide
            mood="celebrating"
            compact
            studentName={progress.studentName}
            message="Chúc mừng em! Em đã trở thành một nhà khoa học nhí biết yêu thiên nhiên và chăm sóc cây trồng, vật nuôi. Hãy tiếp tục thực hiện những việc làm tốt đẹp mỗi ngày nhé!"
          />
        </div>

        {/* Metrics 2x2 Grid */}
        <div className="lg:col-span-5 grid grid-cols-2 gap-3 text-left">
          <div className="p-4 rounded-2xl bg-[#FFFDF4] border border-[#E8E2C8]">
            <p className="text-xs font-bold text-slate-500">Tổng số điểm</p>
            <p className="text-2xl font-extrabold text-[#D97706] tabular-nums mt-1">
              {progress.score}
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-[#FFFDF4] border border-[#E8E2C8]">
            <p className="text-xs font-bold text-slate-500">Số sao đạt được</p>
            <p className="text-2xl font-extrabold text-[#EAB308] tabular-nums mt-1 flex items-center gap-1">
              <Star className="w-5 h-5 fill-current" /> {progress.stars}
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-[#FFFDF4] border border-[#E8E2C8]">
            <p className="text-xs font-bold text-slate-500">Nhiệm vụ hoàn thành</p>
            <p className="text-2xl font-extrabold text-[#55B85A] tabular-nums mt-1 flex items-center gap-1">
              <CheckCircle2 className="w-5 h-5" /> {progress.completedTasks.length}/{totalTasks}
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-[#FFFDF4] border border-[#E8E2C8]">
            <p className="text-xs font-bold text-slate-500">Kế hoạch đã tạo</p>
            <p className="text-2xl font-extrabold text-[#7C3AED] tabular-nums mt-1 flex items-center gap-1">
              <ClipboardList className="w-5 h-5" /> {progress.carePlans.length}
            </p>
          </div>
        </div>
      </div>

      {/* Badges */}
      <div className="bg-white border border-[#E8E2C8] rounded-3xl p-5 shadow-sm space-y-3.5">
        <div className="flex items-center gap-2">
          <Award className="w-5 h-5 text-[#D97706]" />
          <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
            Bộ sưu tập huy hiệu ({progress.badges.length}/{BADGES.length})
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-3">
          {BADGES.map((b) => (
            <BadgeChipIcon
              key={b.id}
              badgeId={b.id}
              unlocked={progress.badges.includes(b.id)}
            />
          ))}
        </div>
      </div>

      {/* Saved Care Plans */}
      <div className="bg-white border border-[#E8E2C8] rounded-3xl p-5 shadow-sm space-y-3.5">
        <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
          Kế hoạch chăm sóc đã tạo
        </h3>
        {progress.carePlans.length === 0 ? (
          <div className="p-4 rounded-2xl bg-[#FFFDF4] border border-[#E8E2C8] text-sm text-slate-700">
            Em chưa lưu kế hoạch nào. Hãy ghé Xưởng sáng tạo để lập kế hoạch chăm sóc cây trồng hoặc vật nuôi cho gia đình mình nhé!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {progress.carePlans.map((plan) => (
              <div
                key={plan.id}
                className="p-4 rounded-2xl bg-[#FFFDF4] border border-[#E8E2C8] space-y-1.5 text-sm"
              >
                <p className="font-display font-bold text-lg text-slate-900">
                  {plan.subjectName} ({plan.category})
                </p>
                <p className="text-slate-600">
                  Ngày lập: {plan.createdAt} · {plan.tasks.length} nhiệm vụ
                </p>
                <p className="text-slate-800">
                  <strong>Mục tiêu:</strong> {plan.careGoal}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer Actions */}
      <div className="flex flex-wrap items-center justify-center gap-3 pb-6">
        <button
          type="button"
          onClick={onExploreAgain}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#55B85A] hover:bg-[#449D49] text-white font-display font-bold text-base shadow-sm"
        >
          <RotateCcw className="w-5 h-5" />
          Khám phá lại
        </button>
        <button
          type="button"
          onClick={onViewWorkshop}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#A78BFA] hover:bg-[#8B5CF6] text-white font-display font-bold text-base shadow-sm"
        >
          <ClipboardList className="w-5 h-5" />
          Xem kế hoạch chăm sóc
        </button>
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-display font-bold text-base shadow-sm"
        >
          <Home className="w-5 h-5" />
          Về trang chủ
        </button>
      </div>
    </section>
  );
};
