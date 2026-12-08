import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Droplets,
  HelpCircle,
  Layers,
  Leaf,
  RotateCcw,
  ShieldAlert,
  Sun,
} from 'lucide-react';
import {
  PLANT_CLINIC_CASES,
  PLANT_MATCH_PAIRS,
  PLANTS_DATA,
} from '../data/curriculum';
import { zonePlantGardenImg } from '../assets/images';
import { GuideMood } from '../types';
import { soundEngine } from '../utils/sound';
import { PlantVisualSVG } from './InteractiveArt';
import { MatchingBoard } from './MatchingBoard';

interface Zone1Props {
  completedTasks: string[];
  onCompleteTask: (
    taskId: string,
    points: number,
    stars: number,
    zoneId?: number,
    badgeId?: string
  ) => void;
  onGuideChange: (msg: string, mood: GuideMood) => void;
  onTriggerBurst: (label: string) => void;
  onBackHome: () => void;
  onGoNextZone: () => void;
}

export const Zone1Plants: React.FC<Zone1Props> = ({
  completedTasks,
  onCompleteTask,
  onGuideChange,
  onTriggerBurst,
  onBackHome,
  onGoNextZone,
}) => {
  const [activeTab, setActiveTab] = useState<'explore' | 'clinic' | 'match'>(
    'explore'
  );

  // Activity 1: Explore 4 plants + anatomy zoom
  const [selectedPlantId, setSelectedPlantId] = useState<string>('cactus');
  const [inspectedPlants, setInspectedPlants] = useState<string[]>(['cactus']);
  const [anatomyTab, setAnatomyTab] = useState<'roots' | 'leaves' | 'flowers'>(
    'roots'
  );

  // Activity 2: Plant Clinic
  const [clinicIndex, setClinicIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [solvedCases, setSolvedCases] = useState<string[]>(() =>
    PLANT_CLINIC_CASES.filter((c) =>
      completedTasks.includes(`z1_${c.id}`)
    ).map((c) => c.id)
  );

  const selectedPlant =
    PLANTS_DATA.find((p) => p.id === selectedPlantId) || PLANTS_DATA[0];

  const handleSelectPlant = (id: string) => {
    setSelectedPlantId(id);
    setAnatomyTab('roots');
    soundEngine.playNavigate();
    onGuideChange('Em thử quan sát thật kĩ rễ, lá và hoa của cây nhé!', 'thinking');

    if (!inspectedPlants.includes(id)) {
      const next = [...inspectedPlants, id];
      setInspectedPlants(next);
      if (next.length === PLANTS_DATA.length) {
        soundEngine.playComplete();
        onCompleteTask('z1_explore_all', 10, 1, 1, 'mam_xanh');
        onTriggerBurst('+10 điểm · Mở khóa Huy hiệu Mầm Xanh');
        onGuideChange('Tuyệt vời! Em đã khám phá đủ 4 loài cây!', 'cheering');
      }
    }
  };

  const currentCase = PLANT_CLINIC_CASES[clinicIndex];
  const isCurrentSolved = solvedCases.includes(currentCase.id);
  const chosenOptionObj = currentCase.options.find(
    (o) => o.id === selectedOption
  );

  const handleClinicChoice = (optionId: string) => {
    if (isCurrentSolved && chosenOptionObj?.isCorrect) return;
    setSelectedOption(optionId);
    const opt = currentCase.options.find((o) => o.id === optionId);
    if (!opt) return;

    if (opt.isCorrect) {
      soundEngine.playSuccess();
      if (!solvedCases.includes(currentCase.id)) {
        setSolvedCases((prev) => [...prev, currentCase.id]);
      }
      onCompleteTask(`z1_${currentCase.id}`, 10, 1, 1, 'mam_xanh');
      onTriggerBurst('+10 điểm');
      onGuideChange('Tuyệt vời! Em đã tìm ra đáp án!', 'cheering');
    } else {
      soundEngine.playTryAgain();
      onGuideChange('Hãy suy nghĩ thêm một chút!', 'encouraging');
    }
  };

  const handleRetryClinic = () => {
    setSelectedOption(null);
    setShowHint(false);
  };

  const handleSwitchClinicCase = (idx: number) => {
    setClinicIndex(idx);
    setSelectedOption(null);
    setShowHint(false);
    onGuideChange('Theo em, cây đang cần điều gì?', 'thinking');
  };

  return (
    <section className="space-y-4">
      {/* Zone Header */}
      <div className="bg-white border border-[#E8E2C8] rounded-3xl p-4 sm:p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <img
              src={zonePlantGardenImg}
              alt="Vườn cây khám phá"
              className="hidden sm:block w-24 h-16 rounded-2xl object-cover border border-[#DCE8CC] shrink-0"
            />
            <div className="min-w-0">
              <button
                type="button"
                onClick={onBackHome}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-600 hover:text-slate-900 mb-1"
              >
                <ArrowLeft className="w-4 h-4" />
                Về trang chủ
              </button>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-tight">
                Khu vực 1: Khám phá cây trồng
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                Chủ đề: Mỗi loài cây có nhu cầu sống khác nhau về nước, ánh sáng và đất trồng.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 bg-[#F4F7EE] p-1.5 rounded-2xl border border-[#DCE8CC]">
            <button
              type="button"
              onClick={() => {
                setActiveTab('explore');
                soundEngine.playNavigate();
              }}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'explore'
                  ? 'bg-[#55B85A] text-white shadow-sm'
                  : 'text-slate-700 hover:bg-white'
              }`}
            >
              1. Vườn cây 3D
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('clinic');
                soundEngine.playNavigate();
                onGuideChange('Theo em, cây đang cần điều gì?', 'thinking');
              }}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'clinic'
                  ? 'bg-[#55B85A] text-white shadow-sm'
                  : 'text-slate-700 hover:bg-white'
              }`}
            >
              2. Phòng khám cây xanh ({solvedCases.length}/4)
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('match');
                soundEngine.playNavigate();
              }}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'match'
                  ? 'bg-[#55B85A] text-white shadow-sm'
                  : 'text-slate-700 hover:bg-white'
              }`}
            >
              3. Ghép nhu cầu
            </button>
          </div>
        </div>
      </div>

      {/* Activity 1: 3D Garden Explorer */}
      {activeTab === 'explore' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
          {/* Garden Stage */}
          <div className="md:col-span-5 xl:col-span-4 bg-white border border-[#E8E2C8] rounded-3xl p-4 sm:p-5 shadow-sm">
            <div className="flex items-center justify-between gap-2 mb-3">
              <h3 className="text-base sm:text-lg font-bold text-slate-900">
                Chọn một loài cây để phóng to
              </h3>
              <span className="text-xs font-semibold text-[#3C8E40] tabular-nums">
                Đã xem {inspectedPlants.length}/4
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {PLANTS_DATA.map((plant) => {
                const isSelected = plant.id === selectedPlantId;
                const isSeen = inspectedPlants.includes(plant.id);
                return (
                  <button
                    key={plant.id}
                    type="button"
                    onClick={() => handleSelectPlant(plant.id)}
                    className={`group relative rounded-2xl border-2 p-2.5 text-center transition-all ${
                      isSelected
                        ? 'border-[#55B85A] bg-[#EBF7EC] shadow-md scale-[1.02]'
                        : 'border-slate-200 bg-[#FFFDF4] hover:border-[#55B85A]/60'
                    }`}
                  >
                    <div className="flex justify-center">
                      <PlantVisualSVG
                        plantId={plant.id}
                        mood="happy"
                        className={`w-20 h-20 sm:w-22 sm:h-22 transition-transform duration-300 ${
                          isSelected ? 'scale-110' : 'group-hover:scale-105'
                        }`}
                      />
                    </div>
                    <p className="font-display font-bold text-sm text-slate-900 mt-1">
                      {plant.name}
                    </p>
                    {isSeen && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#2E7D32] mt-0.5">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Đã quan sát
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {completedTasks.includes('z1_explore_all') && (
              <div className="mt-3 p-3 rounded-2xl bg-[#EBF7EC] border border-[#A7DFAA] text-xs sm:text-sm font-medium text-[#1E5622]">
                Em đã quan sát cả 4 loài cây! Hãy chuyển sang <strong>Phòng khám cây xanh</strong> để thực hành nhé.
              </div>
            )}
          </div>

          {/* Magnified Inspector */}
          <div className="md:col-span-7 xl:col-span-8 bg-white border border-[#E8E2C8] rounded-3xl p-4 sm:p-5 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row items-center gap-5 pb-4 border-b border-slate-100">
              <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-3xl bg-gradient-to-b from-[#E0F2FE] via-[#FFFDF4] to-[#DCFCE7] border border-[#DCE8CC] flex items-center justify-center shrink-0">
                <PlantVisualSVG
                  plantId={selectedPlant.id}
                  mood="happy"
                  className="w-28 h-28 sm:w-32 sm:h-32 transition-transform duration-300 scale-105"
                />
              </div>

              <div className="flex-1 w-full text-center sm:text-left space-y-3">
                <div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                    {selectedPlant.name}
                  </h3>
                  <p className="text-sm font-medium text-[#3C8E40]">
                    {selectedPlant.tagline}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-left text-xs sm:text-sm text-slate-700">
                  <div className="p-2.5 rounded-2xl bg-[#FFFDF4] border border-[#E8E2C8]">
                    <p className="font-bold text-slate-900 flex items-center gap-1.5">
                      <Sun className="w-4 h-4 text-amber-500 shrink-0" /> Ánh sáng
                    </p>
                    <p className="mt-0.5">{selectedPlant.sunlight}</p>
                  </div>
                  <div className="p-2.5 rounded-2xl bg-[#FFFDF4] border border-[#E8E2C8]">
                    <p className="font-bold text-slate-900 flex items-center gap-1.5">
                      <Droplets className="w-4 h-4 text-[#45B7E8] shrink-0" /> Nước
                    </p>
                    <p className="mt-0.5">{selectedPlant.water}</p>
                  </div>
                  <div className="p-2.5 rounded-2xl bg-[#FFFDF4] border border-[#E8E2C8]">
                    <p className="font-bold text-slate-900 flex items-center gap-1.5">
                      <Layers className="w-4 h-4 text-amber-700 shrink-0" /> Đất / Nơi bám
                    </p>
                    <p className="mt-0.5">{selectedPlant.soil}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Anatomy Tabs + Safety in horizontal flow */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
              <div className="xl:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Phóng to bộ phận của cây
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {(
                      [
                        { id: 'roots', label: 'Quan sát Rễ' },
                        { id: 'leaves', label: 'Quan sát Lá' },
                        { id: 'flowers', label: 'Quan sát Hoa' },
                      ] as const
                    ).map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setAnatomyTab(t.id)}
                        className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                          anatomyTab === t.id
                            ? 'bg-slate-900 text-white'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="p-3.5 rounded-2xl bg-[#F8FAFC] border border-slate-200 text-sm text-slate-800 leading-relaxed">
                  {selectedPlant.anatomy[anatomyTab]}
                </div>
              </div>

              <div className="xl:col-span-5 p-3.5 rounded-2xl bg-[#FFF8E6] border border-[#F5D76E] flex items-start gap-2.5 text-xs sm:text-sm text-slate-800 h-full">
                <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Lưu ý an toàn:</strong> {selectedPlant.safetyTip}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Activity 2: Plant Clinic */}
      {activeTab === 'clinic' && (
        <div className="bg-white border border-[#E8E2C8] rounded-3xl p-4 sm:p-5 shadow-sm space-y-4">
          {/* Case selector */}
          <div className="flex flex-wrap gap-2">
            {PLANT_CLINIC_CASES.map((c, idx) => {
              const solved = solvedCases.includes(c.id);
              const active = idx === clinicIndex;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => handleSwitchClinicCase(idx)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-all whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                    active
                      ? 'bg-[#55B85A] text-white border-[#55B85A]'
                      : solved
                      ? 'bg-[#EBF7EC] text-[#27672A] border-[#A7DFAA]'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <span>Tình huống {idx + 1}</span>
                  {solved && <CheckCircle2 className="w-4 h-4" />}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
            {/* Visual observation */}
            <div className="md:col-span-4 flex flex-col items-center justify-center p-5 rounded-3xl bg-[#FFFDF4] border border-[#E8E2C8]">
              <PlantVisualSVG
                plantId={currentCase.subjectId}
                mood={
                  isCurrentSolved || chosenOptionObj?.isCorrect ? 'happy' : 'sad'
                }
                className="w-40 h-40"
              />
              <p className="mt-2 text-sm font-bold text-slate-800 text-center">
                {isCurrentSolved || chosenOptionObj?.isCorrect
                  ? 'Trạng thái: Cây đã vui tươi, khỏe mạnh!'
                  : 'Trạng thái: Cây đang buồn, cần được giúp đỡ!'}
              </p>
              <p className="text-xs text-slate-500 mt-1 text-center">
                {currentCase.observationPrompt}
              </p>
            </div>

            {/* Thinking & Choice */}
            <div className="md:col-span-8 space-y-3">
              <div>
                <p className="text-xs font-bold text-[#3C8E40] uppercase tracking-wider">
                  Bước 1: Quan sát & Suy nghĩ
                </p>
                <h3 className="text-xl font-extrabold text-slate-900 mt-1">
                  {currentCase.title}
                </h3>
                <p className="text-base text-slate-700 mt-1.5 leading-relaxed">
                  {currentCase.situation}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setShowHint((v) => !v)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#E0F2FE] text-[#0369A1] text-sm font-bold hover:bg-[#BAE6FD] transition-colors"
                >
                  <HelpCircle className="w-4 h-4" />
                  {showHint ? 'Ẩn gợi ý' : 'Gợi ý từ Bé Mầm Xanh'}
                </button>
                {selectedOption && !chosenOptionObj?.isCorrect && (
                  <button
                    type="button"
                    onClick={handleRetryClinic}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FFF4EB] text-[#C2410C] text-sm font-bold hover:bg-[#FFEDD5] transition-colors"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Thử lại
                  </button>
                )}
              </div>

              {showHint && (
                <div className="p-3.5 rounded-2xl bg-[#F0F9FF] border border-[#BAE6FD] text-sm text-slate-800">
                  <strong>Gợi ý:</strong> {currentCase.hint}
                </div>
              )}

              <div className="space-y-2.5">
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Bước 2: Chọn cách chăm sóc phù hợp
                </p>
                {currentCase.options.map((opt) => {
                  const isPicked = selectedOption === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleClinicChoice(opt.id)}
                      className={`w-full text-left p-4 rounded-2xl border-2 text-sm sm:text-base font-medium transition-all ${
                        isPicked
                          ? opt.isCorrect
                            ? 'bg-[#EBF7EC] border-[#55B85A] text-[#1E5622]'
                            : 'bg-[#FFF4EB] border-[#FF9848] text-[#9A3412]'
                          : 'bg-white border-slate-200 hover:border-[#55B85A] text-slate-800'
                      }`}
                    >
                      {opt.text}
                    </button>
                  );
                })}
              </div>

              {chosenOptionObj && (
                <div
                  className={`p-4 rounded-2xl border text-sm sm:text-base font-medium ${
                    chosenOptionObj.isCorrect
                      ? 'bg-[#EBF7EC] border-[#A7DFAA] text-[#1E5622]'
                      : 'bg-[#FFF4EB] border-[#FDBA74] text-[#9A3412]'
                  }`}
                >
                  <p>{chosenOptionObj.feedback}</p>
                  {chosenOptionObj.isCorrect && (
                    <p className="mt-2 pt-2 border-t border-[#A7DFAA] text-sm">
                      <strong>Rút ra kiến thức:</strong> {currentCase.takeaway}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Activity 3: Matching */}
      {activeTab === 'match' && (
        <MatchingBoard
          title="Ghép việc làm với nhu cầu của cây"
          leftHeader="Việc làm chăm sóc"
          rightHeader="Nhu cầu được đáp ứng"
          pairs={PLANT_MATCH_PAIRS}
          accentColor="#55B85A"
          isCompleted={completedTasks.includes('z1_match_plants')}
          onComplete={() => {
            onCompleteTask('z1_match_plants', 20, 2, 1, 'mam_xanh');
            onTriggerBurst('+20 điểm · Tuyệt vời!');
          }}
          onGuideFeedback={(msg, good) =>
            onGuideChange(msg, good ? 'cheering' : 'encouraging')
          }
        />
      )}

      {/* Bottom Zone Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <div className="flex items-center gap-2 text-sm text-slate-600">
          <Leaf className="w-4 h-4 text-[#55B85A]" />
          <span>
            Nhớ nhé: Không tự ý sử dụng phân bón hóa học hoặc thuốc bảo vệ thực vật khi chưa có người lớn hướng dẫn!
          </span>
        </div>
        <button
          type="button"
          onClick={onGoNextZone}
          className="px-5 py-3 rounded-2xl bg-[#45B7E8] hover:bg-[#32A4D6] text-white font-display font-bold text-base shadow-sm transition-colors whitespace-nowrap shrink-0"
        >
          Sang Khu vực 2: Chăm sóc vật nuôi →
        </button>
      </div>
    </section>
  );
};
