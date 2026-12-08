import React, { useState } from 'react';
import {
  Award,
  CheckCircle2,
  Play,
  Star,
  Trophy,
  UserCheck,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { mamXanhGuideImg } from './assets/images';
import { BadgeChipIcon } from './components/BadgeShowcase';
import {
  BeeAnnouncer,
  MamXanhGuide,
  RewardBurst,
} from './components/CharacterWidgets';
import { SummaryScreen } from './components/SummaryScreen';
import { Zone1Plants } from './components/Zone1Plants';
import { Zone2Animals } from './components/Zone2Animals';
import { Zone3Challenges } from './components/Zone3Challenges';
import { Zone4Arena } from './components/Zone4Arena';
import { Zone5Workshop } from './components/Zone5Workshop';
import { BADGES, GUIDE_LINES, ZONE_CARDS } from './data/curriculum';
import { useLearningProgress } from './hooks/useLearningProgress';
import { GuideMood, ScreenId } from './types';
import { soundEngine } from './utils/sound';

export default function App() {
  const {
    progress,
    totalMissionTarget,
    completionPercent,
    setStudentName,
    toggleSound,
    completeTask,
    recordArenaResult,
    saveCarePlan,
    addJournalEntry,
  } = useLearningProgress();

  const [screen, setScreen] = useState<ScreenId>('home');
  const [guideMessage, setGuideMessage] = useState<string>(GUIDE_LINES[0]);
  const [guideMood, setGuideMood] = useState<GuideMood>('happy');
  const [burstLabel, setBurstLabel] = useState<string | null>(null);
  const [nameDraft, setNameDraft] = useState<string>(progress.studentName);
  const [nameSavedToast, setNameSavedToast] = useState(false);

  const triggerBurst = (label: string) => {
    setBurstLabel(label);
    window.setTimeout(() => setBurstLabel(null), 1300);
  };

  const handleGuideChange = (msg: string, mood: GuideMood) => {
    setGuideMessage(msg);
    setGuideMood(mood);
  };

  const navigateTo = (target: ScreenId, greeting?: string) => {
    setScreen(target);
    soundEngine.playNavigate();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (greeting) {
      handleGuideChange(greeting, 'happy');
    }
  };

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    setStudentName(nameDraft.trim());
    soundEngine.playWelcome();
    setNameSavedToast(true);
    handleGuideChange(
      nameDraft.trim()
        ? `Xin chào ${nameDraft.trim()}! Chúng ta cùng chăm sóc những người bạn nhỏ nhé!`
        : 'Xin chào các nhà khoa học nhí!',
      'happy'
    );
    window.setTimeout(() => setNameSavedToast(false), 2400);
  };

  const navItems: {
    screen: ScreenId;
    label: string;
    activeClass: string;
    hoverClass: string;
    greeting: string;
  }[] = [
    {
      screen: 'zone1',
      label: 'Cây trồng',
      activeClass: 'bg-[#EBF7EC] text-[#2E7D32] ring-1 ring-[#55B85A]/40',
      hoverClass: 'hover:text-[#2E7D32] hover:bg-[#EBF7EC]/60',
      greeting: 'Em thử quan sát thật kĩ từng loài cây nhé!',
    },
    {
      screen: 'zone2',
      label: 'Vật nuôi',
      activeClass: 'bg-[#EEF8FD] text-[#0284C7] ring-1 ring-[#45B7E8]/40',
      hoverClass: 'hover:text-[#0284C7] hover:bg-[#EEF8FD]/60',
      greeting: 'Chúng ta cùng chăm sóc những người bạn nhỏ nhé!',
    },
    {
      screen: 'zone3',
      label: 'Thử thách',
      activeClass: 'bg-[#FFF4EB] text-[#C2410C] ring-1 ring-[#FF9848]/40',
      hoverClass: 'hover:text-[#C2410C] hover:bg-[#FFF4EB]/60',
      greeting: 'Hãy suy nghĩ thêm một chút trước khi chọn nhé!',
    },
    {
      screen: 'zone4',
      label: 'Đấu trường',
      activeClass: 'bg-[#FFF8DC] text-[#B45309] ring-1 ring-[#FFD34E]/60',
      hoverClass: 'hover:text-[#B45309] hover:bg-[#FFF8DC]/60',
      greeting: 'Sẵn sàng chinh phục Đấu trường Chăm sóc chưa nào!',
    },
    {
      screen: 'zone5',
      label: 'Lập kế hoạch',
      activeClass: 'bg-[#F3F0FF] text-[#7C3AED] ring-1 ring-[#A78BFA]/40',
      hoverClass: 'hover:text-[#7C3AED] hover:bg-[#F3F0FF]/60',
      greeting: 'Hãy lập kế hoạch chăm sóc thật khoa học nhé!',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF4] text-slate-800 overflow-x-hidden">
      <RewardBurst show={Boolean(burstLabel)} label={burstLabel || ''} />

      {/* Top Bar (Compact wide-screen single-row contract) */}
      <header className="no-print sticky top-0 z-30 bg-[#FFFDF4]/95 backdrop-blur border-b border-[#E8E2C8]">
        <div className="max-w-[1440px] mx-auto px-3 sm:px-5 lg:px-8 py-2.5 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigateTo('home', GUIDE_LINES[0])}
            className="text-left font-display font-extrabold text-base sm:text-lg lg:text-xl text-slate-900 tracking-tight whitespace-nowrap shrink-0"
          >
            NHÀ KHOA HỌC NHÍ
          </button>

          <nav
            aria-label="Điều hướng 5 khu vực"
            className="hidden md:flex items-center gap-1.5 lg:gap-2 text-xs lg:text-sm font-bold text-slate-600"
          >
            {navItems.map((item) => (
              <button
                key={item.screen}
                type="button"
                onClick={() => navigateTo(item.screen, item.greeting)}
                className={`px-3 py-1.5 rounded-xl transition-all whitespace-nowrap shrink-0 ${
                  screen === item.screen ? item.activeClass : item.hoverClass
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => navigateTo('summary', 'Cùng xem thành tích của em nào!')}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl bg-[#55B85A] hover:bg-[#449D49] text-white text-xs sm:text-sm font-bold shadow-sm transition-colors whitespace-nowrap shrink-0"
            >
              <Trophy className="w-4 h-4" />
              Tổng kết
            </button>
          </div>
        </div>

        {/* Compact horizontal quick-nav for small/landscape phone screens */}
        <nav
          aria-label="Điều hướng nhanh 5 khu vực"
          className="md:hidden border-t border-[#EFEAD5] px-3 py-1.5 flex items-center gap-1.5 overflow-x-auto no-scrollbar text-xs font-bold text-slate-600"
        >
          {navItems.map((item) => (
            <button
              key={item.screen}
              type="button"
              onClick={() => navigateTo(item.screen, item.greeting)}
              className={`px-2.5 py-1 rounded-lg transition-all whitespace-nowrap shrink-0 ${
                screen === item.screen ? item.activeClass : 'bg-white/70 border border-[#E8E2C8]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </header>

      {/* Main Content */}
      <main className="landscape-compact-main flex-1 max-w-[1440px] w-full mx-auto px-3 sm:px-5 lg:px-8 py-4 sm:py-5 space-y-5">
        {/* Compact Horizontal Student Progress Dashboard */}
        <section
          aria-label="Thông tin học sinh và tiến trình"
          className="no-print bg-white border border-[#E8E2C8] rounded-2xl px-3.5 py-2.5 sm:px-4 sm:py-3 shadow-sm"
        >
          <div className="flex flex-wrap xl:flex-nowrap items-center justify-between gap-x-4 gap-y-2.5">
            <form
              onSubmit={handleSaveName}
              className="flex items-center gap-2 shrink-0"
            >
              <label
                htmlFor="student-name-input"
                className="text-xs sm:text-sm font-bold text-slate-700 whitespace-nowrap"
              >
                Học sinh:
              </label>
              <input
                id="student-name-input"
                type="text"
                value={nameDraft}
                onChange={(e) => setNameDraft(e.target.value)}
                placeholder="Nhập tên của em..."
                className="rounded-xl border border-slate-300 bg-[#FFFDF4] px-3 py-1.5 text-xs sm:text-sm font-semibold text-slate-900 focus:outline-none focus:border-[#55B85A] w-36 sm:w-44"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0"
              >
                <UserCheck className="w-3.5 h-3.5" />
                Lưu
              </button>
              {nameSavedToast && (
                <span className="text-xs font-bold text-[#2E7D32] whitespace-nowrap">
                  Đã lưu!
                </span>
              )}
            </form>

            {/* Inline Progress Bar */}
            <div className="flex-1 min-w-[180px] max-w-md">
              <div className="flex items-center justify-between text-[11px] sm:text-xs font-bold text-slate-600 mb-1">
                <span className="truncate">Tiến trình Bài 17 · Khoa học 4</span>
                <span className="tabular-nums text-[#2E7D32] ml-2">{completionPercent}%</span>
              </div>
              <div className="w-full h-2.5 bg-[#F4F1E1] rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#55B85A] via-[#45B7E8] to-[#FFD34E] transition-all duration-500 rounded-full"
                  style={{ width: `${completionPercent}%` }}
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3.5 text-xs sm:text-sm font-semibold text-slate-700 shrink-0">
              <span className="tabular-nums">
                Điểm: <strong className="text-[#D97706]">{progress.score}</strong>
              </span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="inline-flex items-center gap-1 tabular-nums">
                <Star className="w-3.5 h-3.5 text-[#EAB308] fill-current" />
                <strong className="text-slate-900">{progress.stars}</strong>
              </span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="tabular-nums">
                NV:{' '}
                <strong className="text-[#2E7D32]">
                  {progress.completedTasks.length}/{totalMissionTarget}
                </strong>
              </span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="inline-flex items-center gap-1 tabular-nums">
                <Award className="w-3.5 h-3.5 text-[#7C3AED]" />
                <strong className="text-slate-900">
                  {progress.badges.length}/{BADGES.length}
                </strong>
              </span>

              <button
                type="button"
                onClick={toggleSound}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-colors whitespace-nowrap shrink-0"
                aria-label={progress.soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
              >
                {progress.soundEnabled ? (
                  <>
                    <Volume2 className="w-3.5 h-3.5 text-[#55B85A]" />
                    <span className="hidden sm:inline">Âm thanh</span>
                  </>
                ) : (
                  <>
                    <VolumeX className="w-3.5 h-3.5 text-slate-500" />
                    <span className="hidden sm:inline">Đã tắt</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </section>

        {/* HOME SCREEN */}
        {screen === 'home' && (
          <div className="space-y-5">
            {/* Wide Horizontal Hero Section */}
            <section className="bg-white border border-[#E8E2C8] rounded-3xl p-4 sm:p-5 lg:p-6 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
              <div className="md:col-span-7 xl:col-span-8 flex flex-col justify-between gap-4">
                <div className="space-y-1.5">
                  <p className="text-xs sm:text-sm font-bold text-[#3C8E40]">
                    Khoa học lớp 4 · Kết nối tri thức với cuộc sống · Bài 17
                  </p>
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 leading-tight">
                      NHÀ KHOA HỌC NHÍ
                    </h1>
                    <p className="text-lg sm:text-xl font-display font-bold text-[#0284C7]">
                      — Hành trình chăm sóc cây trồng và vật nuôi
                    </p>
                  </div>
                  <p className="text-sm sm:text-base font-semibold text-slate-600">
                    “Hiểu nhu cầu – Biết chăm sóc – Nuôi dưỡng sự sống”
                  </p>
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-2 gap-3">
                  <MamXanhGuide
                    mood="happy"
                    compact
                    studentName={progress.studentName}
                    message={
                      progress.studentName
                        ? `Xin chào ${progress.studentName}! Cùng khám phá 5 khu vực chăm sóc cây trồng và vật nuôi nhé!`
                        : 'Xin chào các nhà khoa học nhí! Nhập tên ở trên rồi chọn khu vực để bắt đầu nhé!'
                    }
                  />

                  <BeeAnnouncer
                    text={
                      progress.completedTasks.length === 0
                        ? 'Hoàn thành nhiệm vụ (+10 điểm), ghép nối (+20 điểm), lập kế hoạch (+30 điểm) để nhận đủ 5 huy hiệu!'
                        : `Em đã đạt ${progress.score} điểm và hoàn thành ${progress.completedZones.length}/5 khu vực. Cố lên nhé!`
                    }
                  />
                </div>
              </div>

              <div className="md:col-span-5 xl:col-span-4 rounded-2xl overflow-hidden border border-[#E8E2C8] bg-[#EBF7EC] aspect-[4/3] md:aspect-auto md:max-h-[260px]">
                <img
                  src={mamXanhGuideImg}
                  alt="Bé Mầm Xanh cùng khu vườn học tập khoa học lớp 4"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </section>

            {/* 5 Large Functional Zone Cards (Panoramic 5-across on wide horizontal screens) */}
            <section aria-label="5 khu vực học tập tương tác" className="space-y-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  5 Khu vực khám phá & thực hành
                </h2>
                <p className="text-xs sm:text-sm text-slate-600">
                  Quy trình: Quan sát → Suy nghĩ → Lựa chọn → Phản hồi → Kiến thức → Vận dụng
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                {ZONE_CARDS.map((zone) => {
                  const isDone = progress.completedZones.includes(zone.id);
                  const isWideMidCard = zone.id === 5;
                  return (
                    <article
                      key={zone.id}
                      className={`bg-white border border-[#E8E2C8] rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col ${
                        isWideMidCard
                          ? 'sm:col-span-2 lg:col-span-2 lg:flex-row xl:col-span-1 xl:flex-col'
                          : ''
                      }`}
                    >
                      <div
                        className={`relative overflow-hidden bg-slate-100 shrink-0 ${
                          isWideMidCard
                            ? 'aspect-[16/9] lg:aspect-auto lg:w-5/12 xl:w-full xl:aspect-[4/3]'
                            : 'aspect-[4/3]'
                        }`}
                      >
                        <img
                          src={zone.image}
                          alt={zone.title}
                          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                        />
                      </div>

                      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                        <div>
                          <div className="flex items-center justify-between gap-2 text-xs font-bold text-slate-500">
                            <span>Khu vực 0{zone.id}</span>
                            {isDone && (
                              <span className="inline-flex items-center gap-1 text-[#2E7D32]">
                                <CheckCircle2 className="w-3.5 h-3.5" /> Đã tham gia
                              </span>
                            )}
                          </div>
                          <h3 className="font-display font-extrabold text-base sm:text-lg text-slate-900 mt-1 leading-snug">
                            {zone.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                            {zone.subtitle}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            navigateTo(
                              zone.screen,
                              zone.id === 1
                                ? 'Em thử quan sát thật kĩ 4 loài cây nhé!'
                                : zone.id === 2
                                ? 'Chúng ta cùng chăm sóc những người bạn nhỏ nhé!'
                                : zone.id === 3
                                ? 'Hãy suy nghĩ thật kĩ để giải quyết thử thách nhé!'
                                : zone.id === 4
                                ? 'Chào mừng đến Đấu trường Chăm sóc!'
                                : 'Hãy tạo bản kế hoạch chăm sóc thật ý nghĩa!'
                            )
                          }
                          style={{
                            backgroundColor: zone.color,
                            color: zone.id === 4 ? '#1E293B' : '#FFFFFF',
                          }}
                          className="w-full py-2.5 px-4 rounded-2xl font-display font-extrabold text-sm sm:text-base shadow-sm hover:opacity-95 active:scale-[0.99] transition-all inline-flex items-center justify-center gap-2"
                        >
                          <Play className="w-4 h-4 fill-current" />
                          BẮT ĐẦU
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>

            {/* Badge Shelf Preview (5-across horizontal row on wide screens) */}
            <section className="bg-white border border-[#E8E2C8] rounded-3xl p-4 sm:p-5 shadow-sm space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                  <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                    Huy hiệu Nhà khoa học nhí
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Hoàn thành các khu vực để mở khóa toàn bộ 5 huy hiệu danh giá.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigateTo('summary')}
                  className="text-xs sm:text-sm font-bold text-[#2E7D32] hover:underline whitespace-nowrap"
                >
                  Xem màn hình Tổng kết →
                </button>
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
            </section>
          </div>
        )}

        {screen === 'zone1' && (
          <Zone1Plants
            completedTasks={progress.completedTasks}
            onCompleteTask={completeTask}
            onGuideChange={handleGuideChange}
            onTriggerBurst={triggerBurst}
            onBackHome={() => navigateTo('home', GUIDE_LINES[0])}
            onGoNextZone={() =>
              navigateTo('zone2', 'Chúng ta cùng chăm sóc những người bạn nhỏ nhé!')
            }
          />
        )}

        {screen === 'zone2' && (
          <Zone2Animals
            completedTasks={progress.completedTasks}
            onCompleteTask={completeTask}
            onGuideChange={handleGuideChange}
            onTriggerBurst={triggerBurst}
            onBackHome={() => navigateTo('home', GUIDE_LINES[0])}
            onGoNextZone={() =>
              navigateTo('zone3', 'Hãy suy nghĩ thật kĩ để vượt qua 3 cấp độ nhé!')
            }
          />
        )}

        {screen === 'zone3' && (
          <Zone3Challenges
            completedTasks={progress.completedTasks}
            onCompleteTask={completeTask}
            onGuideChange={handleGuideChange}
            onTriggerBurst={triggerBurst}
            onBackHome={() => navigateTo('home', GUIDE_LINES[0])}
            onGoNextZone={() =>
              navigateTo('zone4', 'Chào mừng em đến với Đấu trường Chăm sóc!')
            }
          />
        )}

        {screen === 'zone4' && (
          <Zone4Arena
            studentName={progress.studentName}
            arenaBestScore={progress.arenaBestScore}
            unlockedBadges={progress.badges}
            onFinishRound={recordArenaResult}
            onGuideChange={handleGuideChange}
            onTriggerBurst={triggerBurst}
            onBackHome={() => navigateTo('home', GUIDE_LINES[0])}
            onGoNextZone={() =>
              navigateTo('zone5', 'Hãy lập kế hoạch chăm sóc cho gia đình em nhé!')
            }
          />
        )}

        {screen === 'zone5' && (
          <Zone5Workshop
            studentName={progress.studentName}
            carePlans={progress.carePlans}
            journalEntries={progress.journalEntries}
            onSavePlan={saveCarePlan}
            onAddJournal={addJournalEntry}
            onGuideChange={handleGuideChange}
            onTriggerBurst={triggerBurst}
            onBackHome={() => navigateTo('home', GUIDE_LINES[0])}
            onGoSummary={() => navigateTo('summary', 'Chúc mừng Nhà khoa học nhí!')}
          />
        )}

        {screen === 'summary' && (
          <SummaryScreen
            progress={progress}
            totalTasks={totalMissionTarget}
            onExploreAgain={() => navigateTo('zone1', 'Cùng khám phá lại vườn cây nhé!')}
            onViewWorkshop={() => navigateTo('zone5', 'Xem và chỉnh sửa kế hoạch chăm sóc!')}
            onBackHome={() => navigateTo('home', GUIDE_LINES[0])}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="no-print border-t border-[#E8E2C8] bg-white/70 py-3.5 mt-4">
        <div className="max-w-[1440px] mx-auto px-3 sm:px-5 lg:px-8 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-slate-600">
          <p className="font-semibold text-slate-800">
            NHÀ KHOA HỌC NHÍ – CHĂM SÓC CÂY TRỒNG VÀ VẬT NUÔI
          </p>
          <p>
            Khoa học lớp 4 · Bộ sách Kết nối tri thức với cuộc sống · Bài 17
          </p>
        </div>
      </footer>

      {/* Floating Bé Mầm Xanh Helper when inside Zones 1–5 */}
      {screen !== 'home' && screen !== 'summary' && (
        <MamXanhGuide
          mood={guideMood}
          message={guideMessage}
          studentName={progress.studentName}
        />
      )}
    </div>
  );
}
