import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Droplets,
  HelpCircle,
  HeartHandshake,
  RotateCcw,
  ShieldAlert,
  Sun,
  Thermometer,
  Utensils,
  Wind,
} from 'lucide-react';
import {
  ANIMAL_CLINIC_MISSIONS,
  ANIMAL_MATCH_PAIRS,
  ANIMALS_DATA,
} from '../data/curriculum';
import { zoneHappyFarmImg } from '../assets/images';
import { GuideMood } from '../types';
import { soundEngine } from '../utils/sound';
import { AnimalVisualSVG, VisualMood } from './InteractiveArt';
import { MatchingBoard } from './MatchingBoard';

interface Zone2Props {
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

export const Zone2Animals: React.FC<Zone2Props> = ({
  completedTasks,
  onCompleteTask,
  onGuideChange,
  onTriggerBurst,
  onBackHome,
  onGoNextZone,
}) => {
  const [activeTab, setActiveTab] = useState<'farm' | 'doctor' | 'match'>(
    'farm'
  );
  const [selectedAnimalId, setSelectedAnimalId] = useState<string>('poultry');
  const [inspectedAnimals, setInspectedAnimals] = useState<string[]>([
    'poultry',
  ]);

  const [missionIdx, setMissionIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [solvedMissions, setSolvedMissions] = useState<string[]>(() =>
    ANIMAL_CLINIC_MISSIONS.filter((m) =>
      completedTasks.includes(`z2_${m.id}`)
    ).map((m) => m.id)
  );

  const selectedAnimal =
    ANIMALS_DATA.find((a) => a.id === selectedAnimalId) || ANIMALS_DATA[0];

  const handleSelectAnimal = (id: string) => {
    setSelectedAnimalId(id);
    soundEngine.playNavigate();
    onGuideChange('Chúng ta cùng chăm sóc những người bạn nhỏ nhé!', 'happy');
    if (!inspectedAnimals.includes(id)) {
      const next = [...inspectedAnimals, id];
      setInspectedAnimals(next);
      if (next.length === ANIMALS_DATA.length) {
        soundEngine.playComplete();
        onCompleteTask('z2_farm_all', 10, 1, 2, 'nguoi_ban_vat_nuoi');
        onTriggerBurst('+10 điểm · Mở khóa Người bạn vật nuôi');
      }
    }
  };

  const currentMission = ANIMAL_CLINIC_MISSIONS[missionIdx];
  const isSolved = solvedMissions.includes(currentMission.id);
  const chosenOptionObj = currentMission.options.find(
    (o) => o.id === selectedOption
  );

  const getVisualMood = (): VisualMood => {
    if (isSolved || chosenOptionObj?.isCorrect) return 'happy';
    if (currentMission.id === 'chick_cold') return 'cold';
    if (currentMission.id === 'cow_hot') return 'hot';
    return 'sad';
  };

  const handleChooseMissionOption = (optionId: string) => {
    setSelectedOption(optionId);
    const opt = currentMission.options.find((o) => o.id === optionId);
    if (!opt) return;

    if (opt.isCorrect) {
      soundEngine.playSuccess();
      if (!solvedMissions.includes(currentMission.id)) {
        setSolvedMissions((prev) => [...prev, currentMission.id]);
      }
      onCompleteTask(`z2_${currentMission.id}`, 10, 1, 2, 'nguoi_ban_vat_nuoi');
      onTriggerBurst('+10 điểm');
      onGuideChange('Rất tốt! Em biết chăm sóc vật nuôi đúng cách rồi!', 'cheering');
    } else {
      soundEngine.playTryAgain();
      onGuideChange('Em thử quan sát thật kĩ nhé!', 'encouraging');
    }
  };

  return (
    <section className="space-y-4">
      <div className="bg-white border border-[#E8E2C8] rounded-3xl p-4 sm:p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <img
              src={zoneHappyFarmImg}
              alt="Trang trại vui vẻ"
              className="hidden sm:block w-24 h-16 rounded-2xl object-cover border border-[#CBEAF9] shrink-0"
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
                Khu vực 2: Chăm sóc vật nuôi
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                Chủ đề: Mỗi loại vật nuôi cần thức ăn và điều kiện chăm sóc phù hợp với đặc điểm của chúng.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 bg-[#EEF8FD] p-1.5 rounded-2xl border border-[#CBEAF9]">
            <button
              type="button"
              onClick={() => {
                setActiveTab('farm');
                soundEngine.playNavigate();
              }}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'farm'
                  ? 'bg-[#45B7E8] text-white shadow-sm'
                  : 'text-slate-700 hover:bg-white'
              }`}
            >
              1. Trang trại vui vẻ
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('doctor');
                soundEngine.playNavigate();
                onGuideChange('Em thử quan sát thật kĩ tình huống nhé!', 'thinking');
              }}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'doctor'
                  ? 'bg-[#45B7E8] text-white shadow-sm'
                  : 'text-slate-700 hover:bg-white'
              }`}
            >
              2. Bác sĩ vật nuôi ({solvedMissions.length}/4)
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('match');
                soundEngine.playNavigate();
              }}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'match'
                  ? 'bg-[#45B7E8] text-white shadow-sm'
                  : 'text-slate-700 hover:bg-white'
              }`}
            >
              3. Ghép việc chăm sóc
            </button>
          </div>
        </div>
      </div>

      {/* Activity 1: Happy Farm */}
      {activeTab === 'farm' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
          <div className="md:col-span-5 xl:col-span-4 bg-white border border-[#E8E2C8] rounded-3xl p-4 sm:p-5 shadow-sm">
            <div className="flex items-center justify-between gap-2 mb-3">
              <h3 className="text-base sm:text-lg font-bold text-slate-900">
                Chọn vật nuôi trong trang trại
              </h3>
              <span className="text-xs font-semibold text-[#0284C7] tabular-nums">
                Đã khám phá {inspectedAnimals.length}/4
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {ANIMALS_DATA.map((animal) => {
                const active = animal.id === selectedAnimalId;
                const seen = inspectedAnimals.includes(animal.id);
                return (
                  <button
                    key={animal.id}
                    type="button"
                    onClick={() => handleSelectAnimal(animal.id)}
                    className={`rounded-2xl border-2 p-2.5 text-center transition-all ${
                      active
                        ? 'border-[#45B7E8] bg-[#EEF8FD] shadow-md scale-[1.02]'
                        : 'border-slate-200 bg-[#FFFDF4] hover:border-[#45B7E8]/60'
                    }`}
                  >
                    <div className="flex justify-center">
                      <AnimalVisualSVG
                        animalId={animal.id}
                        mood="happy"
                        className="w-20 h-20 sm:w-22 sm:h-22"
                      />
                    </div>
                    <p className="font-display font-bold text-sm text-slate-900 mt-1">
                      {animal.name}
                    </p>
                    {seen && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0284C7] mt-0.5">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Đã xem
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="md:col-span-7 xl:col-span-8 bg-white border border-[#E8E2C8] rounded-3xl p-4 sm:p-5 shadow-sm space-y-3.5">
            <div className="flex flex-col sm:flex-row items-center gap-4 pb-3.5 border-b border-slate-100">
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-3xl bg-gradient-to-b from-[#E0F2FE] to-[#DCFCE7] border border-[#CBEAF9] flex items-center justify-center shrink-0">
                <AnimalVisualSVG
                  animalId={selectedAnimal.id}
                  mood="happy"
                  className="w-24 h-24 sm:w-28 sm:h-28"
                />
              </div>
              <div className="flex-1 text-center sm:text-left">
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  {selectedAnimal.name}
                </h3>
                <p className="text-xs sm:text-sm font-medium text-[#0284C7]">
                  {selectedAnimal.subtitle}
                </p>
                <p className="mt-2 text-xs sm:text-sm text-slate-700 bg-[#EEF8FD] px-3.5 py-2 rounded-xl">
                  {selectedAnimal.keyTakeaway}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2.5 text-xs sm:text-sm">
              <div className="p-3 rounded-2xl bg-[#FFFDF4] border border-[#E8E2C8]">
                <p className="font-bold text-slate-900 flex items-center gap-1.5">
                  <Utensils className="w-4 h-4 text-[#FF9848]" /> Thức ăn phù hợp
                </p>
                <p className="text-slate-700 mt-1">{selectedAnimal.food}</p>
              </div>
              <div className="p-3 rounded-2xl bg-[#FFFDF4] border border-[#E8E2C8]">
                <p className="font-bold text-slate-900 flex items-center gap-1.5">
                  <Droplets className="w-4 h-4 text-[#45B7E8]" /> Nước uống
                </p>
                <p className="text-slate-700 mt-1">{selectedAnimal.water}</p>
              </div>
              <div className="p-3 rounded-2xl bg-[#FFFDF4] border border-[#E8E2C8]">
                <p className="font-bold text-slate-900 flex items-center gap-1.5">
                  <Wind className="w-4 h-4 text-[#55B85A]" /> Không khí
                </p>
                <p className="text-slate-700 mt-1">{selectedAnimal.air}</p>
              </div>
              <div className="p-3 rounded-2xl bg-[#FFFDF4] border border-[#E8E2C8]">
                <p className="font-bold text-slate-900 flex items-center gap-1.5">
                  <Thermometer className="w-4 h-4 text-rose-500" /> Nhiệt độ thích hợp
                </p>
                <p className="text-slate-700 mt-1">{selectedAnimal.temperature}</p>
              </div>
              <div className="p-3 rounded-2xl bg-[#FFFDF4] border border-[#E8E2C8]">
                <p className="font-bold text-slate-900 flex items-center gap-1.5">
                  <Sun className="w-4 h-4 text-amber-500" /> Ánh sáng & môi trường
                </p>
                <p className="text-slate-700 mt-1">
                  {selectedAnimal.lightAndHabitat}
                </p>
              </div>
              <div className="p-3 rounded-2xl bg-[#FFF8E6] border border-[#F5D76E] flex items-start gap-2 text-slate-800">
                <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>
                  <strong>An toàn khoa học:</strong> {selectedAnimal.safetyTip}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Activity 2: Doctor Missions */}
      {activeTab === 'doctor' && (
        <div className="bg-white border border-[#E8E2C8] rounded-3xl p-4 sm:p-5 shadow-sm space-y-4">
          <div className="flex flex-wrap gap-2">
            {ANIMAL_CLINIC_MISSIONS.map((m, idx) => {
              const solved = solvedMissions.includes(m.id);
              const active = idx === missionIdx;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    setMissionIdx(idx);
                    setSelectedOption(null);
                    setShowHint(false);
                  }}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-all whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                    active
                      ? 'bg-[#45B7E8] text-white border-[#45B7E8]'
                      : solved
                      ? 'bg-[#EBF7EC] text-[#27672A] border-[#A7DFAA]'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <span>Nhiệm vụ {idx + 1}</span>
                  {solved && <CheckCircle2 className="w-4 h-4" />}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
            <div className="md:col-span-4 flex flex-col items-center justify-center p-5 rounded-3xl bg-[#FFFDF4] border border-[#E8E2C8]">
              <AnimalVisualSVG
                animalId={currentMission.subjectId}
                mood={getVisualMood()}
                className="w-40 h-40"
              />
              <p className="mt-2 text-sm font-bold text-slate-800 text-center">
                {isSolved || chosenOptionObj?.isCorrect
                  ? 'Các bạn vật nuôi đang rất vui vẻ và an toàn!'
                  : 'Các bạn vật nuôi đang cần em giúp đỡ!'}
              </p>
            </div>

            <div className="md:col-span-8 space-y-3">
              <div>
                <h3 className="text-xl font-extrabold text-slate-900">
                  {currentMission.title}
                </h3>
                <p className="text-base text-slate-700 mt-1">
                  {currentMission.situation}
                </p>
                <p className="text-sm font-semibold text-[#0284C7] mt-1">
                  {currentMission.observationPrompt}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setShowHint((v) => !v)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#E0F2FE] text-[#0369A1] text-sm font-bold hover:bg-[#BAE6FD]"
                >
                  <HelpCircle className="w-4 h-4" />
                  {showHint ? 'Ẩn gợi ý' : 'Gợi ý'}
                </button>
                {selectedOption && !chosenOptionObj?.isCorrect && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedOption(null);
                      setShowHint(false);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FFF4EB] text-[#C2410C] text-sm font-bold hover:bg-[#FFEDD5]"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Thử lại
                  </button>
                )}
              </div>

              {showHint && (
                <div className="p-3.5 rounded-2xl bg-[#F0F9FF] border border-[#BAE6FD] text-sm text-slate-800">
                  <strong>Gợi ý:</strong> {currentMission.hint}
                </div>
              )}

              <div className="space-y-2.5">
                {currentMission.options.map((opt) => {
                  const picked = selectedOption === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleChooseMissionOption(opt.id)}
                      className={`w-full text-left p-4 rounded-2xl border-2 text-sm sm:text-base font-medium transition-all ${
                        picked
                          ? opt.isCorrect
                            ? 'bg-[#EBF7EC] border-[#55B85A] text-[#1E5622]'
                            : 'bg-[#FFF4EB] border-[#FF9848] text-[#9A3412]'
                          : 'bg-white border-slate-200 hover:border-[#45B7E8] text-slate-800'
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
                      <strong>Ghi nhớ:</strong> {currentMission.takeaway}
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
          title="Ghép nhu cầu với việc chăm sóc vật nuôi"
          leftHeader="Nhu cầu / Yếu tố"
          rightHeader="Lợi ích chăm sóc"
          pairs={ANIMAL_MATCH_PAIRS}
          accentColor="#45B7E8"
          isCompleted={completedTasks.includes('z2_match_animals')}
          onComplete={() => {
            onCompleteTask('z2_match_animals', 20, 2, 2, 'nguoi_ban_vat_nuoi');
            onTriggerBurst('+20 điểm · Xuất sắc!');
          }}
          onGuideFeedback={(msg, good) =>
            onGuideChange(msg, good ? 'cheering' : 'encouraging')
          }
        />
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <div className="flex items-center gap-2 text-sm text-slate-600">
          <HeartHandshake className="w-4 h-4 text-[#45B7E8]" />
          <span>
            Khi vật nuôi bị ốm hoặc có biểu hiện lạ, em cần báo ngay cho người lớn, không tự ý cho uống thuốc!
          </span>
        </div>
        <button
          type="button"
          onClick={onGoNextZone}
          className="px-5 py-3 rounded-2xl bg-[#FF9848] hover:bg-[#EA7E2A] text-white font-display font-bold text-base shadow-sm transition-colors whitespace-nowrap shrink-0"
        >
          Sang Khu vực 3: Thử thách khoa học →
        </button>
      </div>
    </section>
  );
};
