import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Award,
  Clock,
  HelpCircle,
  Play,
  RotateCcw,
  Star,
  Trophy,
} from 'lucide-react';
import { zoneArenaStageImg } from '../assets/images';
import { ARENA_QUESTIONS, BADGES } from '../data/curriculum';
import { ArenaQuestion, GuideMood } from '../types';
import { soundEngine } from '../utils/sound';

interface Zone4Props {
  studentName: string;
  arenaBestScore: number;
  unlockedBadges: string[];
  onFinishRound: (roundScore: number) => void;
  onGuideChange: (msg: string, mood: GuideMood) => void;
  onTriggerBurst: (label: string) => void;
  onBackHome: () => void;
  onGoNextZone: () => void;
}

function pickRandom10(): ArenaQuestion[] {
  const copy = [...ARENA_QUESTIONS];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, 10);
}

function getRankTitle(score: number) {
  if (score === 100) return 'Siêu nhà khoa học nhí';
  if (score >= 80) return 'Nhà khoa học tài năng';
  if (score >= 50) return 'Nhà khoa học chăm chỉ';
  return 'Nhà khám phá tập sự';
}

export const Zone4Arena: React.FC<Zone4Props> = ({
  studentName,
  arenaBestScore,
  unlockedBadges,
  onFinishRound,
  onGuideChange,
  onTriggerBurst,
  onBackHome,
  onGoNextZone,
}) => {
  const [phase, setPhase] = useState<'intro' | 'playing' | 'result'>('intro');
  const [questions, setQuestions] = useState<ArenaQuestion[]>(() =>
    pickRandom10()
  );
  const [currentIdx, setCurrentIdx] = useState(0);
  const [timeLeft, setTimeLeft] = useState(20);
  const [roundScore, setRoundScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [hintsLeft, setHintsLeft] = useState(2);
  const [hintShown, setHintShown] = useState(false);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [timedOut, setTimedOut] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const currentQ = questions[currentIdx];
  const isAnswered = selectedIdx !== null || timedOut;

  useEffect(() => {
    if (phase !== 'playing' || isAnswered) return;
    if (timeLeft <= 0) {
      setTimedOut(true);
      soundEngine.playTryAgain();
      onGuideChange('Hết giờ mất rồi! Cùng xem lời giải để ghi nhớ nhé!', 'encouraging');
      return;
    }
    const timer = window.setInterval(() => {
      setTimeLeft((t) => t - 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase, timeLeft, isAnswered, onGuideChange]);

  const startRound = () => {
    setQuestions(pickRandom10());
    setCurrentIdx(0);
    setTimeLeft(20);
    setRoundScore(0);
    setCorrectCount(0);
    setHintsLeft(2);
    setHintShown(false);
    setSelectedIdx(null);
    setTimedOut(false);
    setShowConfetti(false);
    setPhase('playing');
    soundEngine.playWelcome();
    onGuideChange(
      'Chào mừng đến Đấu trường Chăm sóc! Em hãy đọc kĩ từng câu hỏi nhé!',
      'happy'
    );
  };

  const handleUseHint = () => {
    if (hintsLeft <= 0 || hintShown || isAnswered) return;
    setHintsLeft((h) => h - 1);
    setHintShown(true);
    onGuideChange(`Gợi ý: ${currentQ.hint}`, 'thinking');
  };

  const handleSelectAnswer = (idx: number) => {
    if (isAnswered) return;
    setSelectedIdx(idx);

    if (idx === currentQ.correctIndex) {
      soundEngine.playSuccess();
      setRoundScore((s) => s + 10);
      setCorrectCount((c) => c + 1);
      setShowConfetti(true);
      onTriggerBurst('+10 điểm');
      onGuideChange('Tuyệt vời! Em đã tìm ra đáp án!', 'cheering');
      window.setTimeout(() => setShowConfetti(false), 1400);
    } else {
      soundEngine.playTryAgain();
      onGuideChange('Không sao đâu! Em xem lời giải bên dưới nhé!', 'encouraging');
    }
  };

  const handleNextQuestion = () => {
    if (currentIdx + 1 >= questions.length) {
      soundEngine.playComplete();
      onFinishRound(roundScore);
      setPhase('result');
      onGuideChange(
        `Chúc mừng! Em đạt ${roundScore}/100 điểm – Danh hiệu ${getRankTitle(roundScore)}!`,
        'celebrating'
      );
    } else {
      setCurrentIdx((i) => i + 1);
      setTimeLeft(20);
      setHintShown(false);
      setSelectedIdx(null);
      setTimedOut(false);
      soundEngine.playNavigate();
    }
  };

  return (
    <section className="space-y-4 relative">
      {showConfetti && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-20 z-40 flex justify-center gap-6 overflow-hidden"
        >
          {['#FFD34E', '#55B85A', '#45B7E8', '#FF9848', '#A78BFA', '#F472B6'].map(
            (c, i) => (
              <span
                key={i}
                style={{ backgroundColor: c, animationDelay: `${i * 70}ms` }}
                className="w-3.5 h-3.5 rounded-sm animate-confetti inline-block"
              />
            )
          )}
        </div>
      )}

      {/* Header */}
      <div className="bg-white border border-[#E8E2C8] rounded-3xl p-4 sm:p-5 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4 min-w-0">
          <img
            src={zoneArenaStageImg}
            alt="Đấu trường chăm sóc"
            className="hidden sm:block w-24 h-16 rounded-2xl object-cover border border-[#F5D76E] shrink-0"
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
              Khu vực 4: Đấu trường chăm sóc
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              Game show chinh phục 10 câu hỏi khoa học cùng người dẫn chương trình Bé Mầm Xanh.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 text-sm font-bold text-slate-700 bg-[#FFF8DC] border border-[#F5D76E] px-4 py-2 rounded-2xl">
          <span className="tabular-nums">
            Điểm cao nhất: <strong className="text-[#D97706]">{arenaBestScore}/100</strong>
          </span>
        </div>
      </div>

      {/* Intro Stage */}
      {phase === 'intro' && (
        <div className="bg-white border border-[#E8E2C8] rounded-3xl overflow-hidden shadow-sm grid grid-cols-1 md:grid-cols-12 items-stretch">
          <div className="md:col-span-5 relative aspect-[4/3] md:aspect-auto md:min-h-[260px]">
            <img
              src={zoneArenaStageImg}
              alt="Sân khấu Đấu trường Chăm sóc"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="md:col-span-7 p-5 sm:p-7 flex flex-col justify-between gap-4">
            <div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                Sẵn sàng lên sân khấu, {studentName || 'Nhà khoa học nhí'}!
              </h3>
              <ul className="mt-3 space-y-2 text-sm sm:text-base text-slate-700">
                <li>• Mỗi lượt gồm <strong>10 câu hỏi ngẫu nhiên</strong>, mỗi câu có 4 phương án trả lời.</li>
                <li>• Thời gian suy nghĩ mỗi câu: <strong>20 giây</strong>.</li>
                <li>• Trả lời đúng: <strong>+10 điểm</strong>. Trả lời sai không bị trừ điểm và được xem lời giải chi tiết.</li>
                <li>• Có tối đa <strong>2 lần dùng Gợi ý</strong> trong mỗi lượt thi đấu.</li>
              </ul>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={startRound}
                className="inline-flex items-center gap-2 px-7 py-3 rounded-2xl bg-[#FF9848] hover:bg-[#EA7E2A] text-white font-display font-extrabold text-base sm:text-lg shadow-sm transition-colors"
              >
                <Play className="w-5 h-5 fill-current" />
                Bắt đầu thi đấu ngay
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Playing Stage */}
      {phase === 'playing' && currentQ && (
        <div className="bg-white border border-[#E8E2C8] rounded-3xl p-4 sm:p-6 shadow-sm space-y-4">
          {/* Top HUD */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
            <div className="flex items-center gap-4">
              <span className="font-display font-bold text-base sm:text-lg text-slate-900 tabular-nums">
                Câu {currentIdx + 1} / {questions.length}
              </span>
              <span className="text-sm font-bold text-[#D97706] tabular-nums">
                Điểm lượt này: {roundScore}
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                disabled={hintsLeft <= 0 || hintShown || isAnswered}
                onClick={handleUseHint}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#E0F2FE] text-[#0369A1] text-xs sm:text-sm font-bold disabled:opacity-45 hover:bg-[#BAE6FD] transition-colors"
              >
                <HelpCircle className="w-4 h-4" />
                Gợi ý ({hintsLeft})
              </button>
              <div
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-mono font-bold text-xs sm:text-sm tabular-nums ${
                  timeLeft <= 5
                    ? 'bg-[#FFF4EB] text-[#C2410C]'
                    : 'bg-slate-100 text-slate-800'
                }`}
              >
                <Clock className="w-4 h-4" />
                {timeLeft}s
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#FFD34E] transition-all duration-300"
              style={{
                width: `${((currentIdx + (isAnswered ? 1 : 0)) / questions.length) * 100}%`,
              }}
            />
          </div>

          {/* Question */}
          <div>
            <h3 className="text-lg sm:text-2xl font-extrabold text-slate-900 leading-snug">
              {currentQ.question}
            </h3>
            {hintShown && (
              <div className="mt-2.5 p-3 rounded-2xl bg-[#F0F9FF] border border-[#BAE6FD] text-sm text-slate-800">
                <strong>Gợi ý từ Bé Mầm Xanh:</strong> {currentQ.hint}
              </div>
            )}
          </div>

          {/* 4 Options */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {currentQ.options.map((opt, idx) => {
              const isCorrect = idx === currentQ.correctIndex;
              const isPicked = selectedIdx === idx;
              let cardStyle =
                'bg-white border-slate-200 hover:border-[#FF9848] text-slate-800';
              if (isAnswered) {
                if (isCorrect) {
                  cardStyle =
                    'bg-[#EBF7EC] border-[#55B85A] text-[#1E5622] font-bold';
                } else if (isPicked) {
                  cardStyle = 'bg-[#FFF4EB] border-[#FF9848] text-[#9A3412]';
                } else {
                  cardStyle = 'bg-slate-50 border-slate-200 text-slate-500';
                }
              }

              return (
                <button
                  key={opt}
                  type="button"
                  disabled={isAnswered}
                  onClick={() => handleSelectAnswer(idx)}
                  className={`text-left p-3.5 sm:p-4 rounded-2xl border-2 text-sm sm:text-base font-medium transition-all min-h-[56px] ${cardStyle}`}
                >
                  <span className="font-display font-bold mr-2">
                    {String.fromCharCode(65 + idx)}.
                  </span>
                  {opt}
                </button>
              );
            })}
          </div>

          {/* Explanation & Next in single horizontal bar */}
          {isAnswered && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
              <div
                className={`flex-1 p-3.5 rounded-2xl border text-sm ${
                  selectedIdx === currentQ.correctIndex
                    ? 'bg-[#EBF7EC] border-[#A7DFAA] text-[#1E5622]'
                    : 'bg-[#FFF4EB] border-[#FDBA74] text-[#9A3412]'
                }`}
              >
                <p className="font-bold">
                  {selectedIdx === currentQ.correctIndex
                    ? 'Chính xác! +10 điểm!'
                    : timedOut
                    ? 'Đã hết thời gian câu này!'
                    : 'Chưa chính xác! Hãy ghi nhớ lời giải nhé:'}
                </p>
                <p className="mt-0.5">{currentQ.explanation}</p>
              </div>

              <button
                type="button"
                onClick={handleNextQuestion}
                className="px-6 py-3 rounded-2xl bg-[#55B85A] hover:bg-[#449D49] text-white font-display font-bold text-base shadow-sm transition-colors whitespace-nowrap shrink-0"
              >
                {currentIdx + 1 >= questions.length
                  ? 'Xem kết quả chung cuộc →'
                  : 'Câu hỏi tiếp theo →'}
              </button>
            </div>
          )}
        </div>
      )}

      {/* Result Stage */}
      {phase === 'result' && (
        <div className="bg-white border border-[#E8E2C8] rounded-3xl p-6 sm:p-8 shadow-sm space-y-6 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-[#FFF8DC] border-2 border-[#FFD34E] text-[#D97706] mx-auto">
            <Trophy className="w-10 h-10" />
          </div>

          <div>
            <p className="text-sm font-bold text-[#D97706] uppercase tracking-wider">
              Tổng kết Đấu trường Chăm sóc
            </p>
            <h3 className="text-3xl font-extrabold text-slate-900 mt-1 tabular-nums">
              {roundScore} / 100 điểm
            </h3>
            <p className="text-lg font-bold text-[#2E7D32] mt-1">
              Danh hiệu: {getRankTitle(roundScore)}
            </p>
            <p className="text-sm text-slate-600 mt-1 tabular-nums">
              Số câu trả lời đúng: {correctCount}/10 câu
            </p>
          </div>

          {/* 4 Badges Showcase */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-left">
            {BADGES.slice(0, 4).map((b) => {
              const hasIt = unlockedBadges.includes(b.id);
              return (
                <div
                  key={b.id}
                  className={`p-3.5 rounded-2xl border flex items-center gap-3 ${
                    hasIt
                      ? 'bg-[#FFFDF4] border-[#FFD34E]'
                      : 'bg-slate-50 border-slate-200 opacity-60'
                  }`}
                >
                  <div
                    style={{ backgroundColor: hasIt ? b.color : '#CBD5E1' }}
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-white shrink-0"
                  >
                    <Award className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-bold text-xs sm:text-sm text-slate-900 truncate">
                      {b.title}
                    </p>
                    <p className="text-xs text-slate-600">
                      {hasIt ? 'Đã nhận' : 'Chưa mở khóa'}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={startRound}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#FF9848] hover:bg-[#EA7E2A] text-white font-display font-bold text-base shadow-sm"
            >
              <RotateCcw className="w-5 h-5" />
              Chơi lại
            </button>
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-display font-bold text-base"
            >
              Về trang chủ
            </button>
            <button
              type="button"
              onClick={onGoNextZone}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#A78BFA] hover:bg-[#8B5CF6] text-white font-display font-bold text-base shadow-sm"
            >
              <Star className="w-5 h-5" />
              Sang Khu vực 5: Xưởng sáng tạo →
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
