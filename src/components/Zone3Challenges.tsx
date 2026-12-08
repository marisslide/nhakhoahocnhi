import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  HelpCircle,
  Lightbulb,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { zoneScienceLabImg } from '../assets/images';
import { GuideMood } from '../types';
import { soundEngine } from '../utils/sound';
import { AnimalVisualSVG, PlantVisualSVG } from './InteractiveArt';

interface Zone3Props {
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

const LEVEL1_QUESTIONS = [
  {
    id: 'l1_q1',
    scene: 'watering' as const,
    question: 'Quan sát hình ảnh: Bạn nhỏ đang làm gì để chăm sóc cây?',
    hint: 'Bạn nhỏ đang cầm bình có vòi sen nghiêng về phía gốc cây.',
    options: ['Tưới nước cho cây', 'Thu hoạch quả', 'Hái lá'],
    correctIndex: 0,
    explanation:
      'Bạn nhỏ đang tưới nước nhẹ nhàng vào gốc để cung cấp đủ nước giúp cây tươi tốt.',
  },
  {
    id: 'l1_q2',
    scene: 'cactus_compare' as const,
    question: 'Cây nào dưới đây thích hợp với nơi có ít nước và đất khô ráo?',
    hint: 'Loài cây có thân mọng nước và lá biến thành gai để sống ở nơi nắng khô.',
    options: ['Cây xương rồng', 'Cây hoa súng', 'Cây lúa'],
    correctIndex: 0,
    explanation:
      'Cây xương rồng thích hợp nơi ít nước, đất khô ráo; trong khi hoa súng và cây lúa cần nhiều nước.',
  },
];

const LEVEL2_QUESTIONS = [
  {
    id: 'l2_q1',
    plantId: 'sprout',
    question:
      'Một chậu cây được đặt trong phòng tối nhiều ngày. Cây có biểu hiện vươn dài yếu ớt, lá nhạt màu. Em sẽ đề xuất việc gì?',
    hint: 'Cây xanh cần ánh sáng để lá tạo ra chất dinh dưỡng nuôi cây.',
    options: [
      'Đưa cây đến nơi có ánh sáng phù hợp',
      'Tưới nước liên tục mỗi giờ',
      'Đặt cây vào trong tủ kín',
    ],
    correctIndex: 0,
    reasonOptions: [
      'Vì cây cần ánh sáng thích hợp để quang hợp và phát triển khỏe mạnh.',
      'Vì tưới nước liên tục có thể thay thế hoàn toàn ánh sáng mặt trời.',
    ],
    correctReasonIndex: 0,
    explanation:
      'Cây đặt trong tối bị thiếu ánh sáng. Đưa cây ra nơi có ánh sáng phù hợp giúp lá xanh trở lại và cây khỏe mạnh.',
  },
  {
    id: 'l2_q2',
    animalId: 'chick',
    question:
      'Buổi tối trời trở lạnh, gió thổi mạnh vào chuồng gà con khiến chúng đứng tụm vào nhau run rẩy. Em cần đề xuất việc gì?',
    hint: 'Hãy nghĩ đến nhiệt độ và không khí quanh chuồng nuôi.',
    options: [
      'Che chắn chuồng kín gió, giữ nền khô ráo và giữ ấm phù hợp',
      'Mở rộng hết cửa chuồng cho thoáng gió lạnh',
      'Tưới thêm nước vào nền chuồng',
    ],
    correctIndex: 0,
    reasonOptions: [
      'Vì giữ ấm và che gió lùa giúp gà con duy trì thân nhiệt và không bị cảm lạnh.',
      'Vì gà con rất thích gió lạnh vào ban đêm.',
    ],
    correctReasonIndex: 0,
    explanation:
      'Gà con cần được che chắn gió lùa và giữ ấm khi trời lạnh để đảm bảo sức khỏe.',
  },
];

const CARE_ACTION_CARDS = [
  'Tưới nước',
  'Đặt nơi có nhiều nắng',
  'Đặt nơi bóng râm hoặc có lưới che',
  'Bón phân phù hợp',
  'Kiểm tra độ ẩm của đất',
];

const GARDEN_TARGETS = [
  {
    id: 'veg',
    name: 'Vườn rau xanh',
    plantVisual: 'sprout',
    requiredCards: ['Tưới nước', 'Đặt nơi có nhiều nắng', 'Bón phân phù hợp', 'Kiểm tra độ ẩm của đất'],
    reasonChoices: [
      {
        id: 'r1',
        text: 'Rau cần đủ nắng, đất ẩm vừa phải và bổ sung dinh dưỡng (cùng người lớn) để phát triển lá non.',
        isGood: true,
      },
      {
        id: 'r2',
        text: 'Rau không cần ánh sáng và không cần tưới nước.',
        isGood: false,
      },
    ],
  },
  {
    id: 'orchid',
    name: 'Chậu hoa lan',
    plantVisual: 'orchid',
    requiredCards: ['Đặt nơi bóng râm hoặc có lưới che', 'Tưới nước', 'Kiểm tra độ ẩm của đất'],
    reasonChoices: [
      {
        id: 'r1',
        text: 'Hoa lan ưa bóng râm hoặc lưới che giảm nắng, chỉ tưới ẩm nhẹ để tránh thối rễ.',
        isGood: true,
      },
      {
        id: 'r2',
        text: 'Hoa lan phải phơi dưới nắng gắt giữa trưa cả ngày.',
        isGood: false,
      },
    ],
  },
  {
    id: 'cactus',
    name: 'Cây xương rồng',
    plantVisual: 'cactus',
    requiredCards: ['Đặt nơi có nhiều nắng', 'Kiểm tra độ ẩm của đất'],
    reasonChoices: [
      {
        id: 'r1',
        text: 'Xương rồng ưa nhiều nắng và cần kiểm tra đất thật khô ráo trước khi tưới ít nước.',
        isGood: true,
      },
      {
        id: 'r2',
        text: 'Xương rồng cần tưới thật nhiều nước mỗi sáng và trưa.',
        isGood: false,
      },
    ],
  },
];

export const Zone3Challenges: React.FC<Zone3Props> = ({
  completedTasks,
  onCompleteTask,
  onGuideChange,
  onTriggerBurst,
  onBackHome,
  onGoNextZone,
}) => {
  const [level, setLevel] = useState<1 | 2 | 3>(1);

  // Level 1 state
  const [l1Idx, setL1Idx] = useState(0);
  const [l1Choice, setL1Choice] = useState<number | null>(null);
  const [l1Hint, setL1Hint] = useState(false);

  // Level 2 state
  const [l2Idx, setL2Idx] = useState(0);
  const [l2Choice, setL2Choice] = useState<number | null>(null);
  const [l2Reason, setL2Reason] = useState<number | null>(null);
  const [l2Hint, setL2Hint] = useState(false);

  // Level 3 state: Problem-solving cards + reasoning for 3 plants
  const [selectedCards, setSelectedCards] = useState<Record<string, string[]>>({
    veg: [],
    orchid: [],
    cactus: [],
  });
  const [selectedReasons, setSelectedReasons] = useState<Record<string, string>>({
    veg: '',
    orchid: '',
    cactus: '',
  });
  const [studentNote, setStudentNote] = useState('');
  const [l3Feedback, setL3Feedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  const l1Q = LEVEL1_QUESTIONS[l1Idx];
  const l2Q = LEVEL2_QUESTIONS[l2Idx];

  const handleL1Answer = (idx: number) => {
    setL1Choice(idx);
    if (idx === l1Q.correctIndex) {
      soundEngine.playSuccess();
      onCompleteTask(`z3_${l1Q.id}`, 10, 1, 3, 'ban_tay_cham_soc');
      onTriggerBurst('+10 điểm');
      onGuideChange('Chính xác! Em thật tinh mắt!', 'cheering');
    } else {
      soundEngine.playTryAgain();
      onGuideChange('Chưa chính xác, em thử quan sát lại nhé!', 'encouraging');
    }
  };

  const handleL2Evaluate = (choiceIdx: number, reasonIdx: number | null) => {
    setL2Choice(choiceIdx);
    if (reasonIdx !== null) setL2Reason(reasonIdx);

    const effectiveReason = reasonIdx !== null ? reasonIdx : l2Reason;
    if (
      choiceIdx === l2Q.correctIndex &&
      effectiveReason === l2Q.correctReasonIndex
    ) {
      soundEngine.playSuccess();
      onCompleteTask(`z3_${l2Q.id}`, 10, 1, 3, 'ban_tay_cham_soc');
      onTriggerBurst('+10 điểm · Suy luận xuất sắc!');
      onGuideChange('Tuyệt vời! Em đã giải thích rất khoa học!', 'cheering');
    } else if (choiceIdx !== l2Q.correctIndex || (effectiveReason !== null && effectiveReason !== l2Q.correctReasonIndex)) {
      soundEngine.playTryAgain();
      onGuideChange('Hãy suy nghĩ thêm về nguyên nhân khoa học nhé!', 'encouraging');
    }
  };

  const toggleGardenCard = (targetId: string, card: string) => {
    setL3Feedback(null);
    setSelectedCards((prev) => {
      const current = prev[targetId] || [];
      const exists = current.includes(card);
      return {
        ...prev,
        [targetId]: exists
          ? current.filter((c) => c !== card)
          : [...current, card],
      };
    });
  };

  const evaluateLevel3 = () => {
    const issues: string[] = [];

    for (const target of GARDEN_TARGETS) {
      const picked = selectedCards[target.id] || [];
      const reasonId = selectedReasons[target.id];
      const reasonObj = target.reasonChoices.find((r) => r.id === reasonId);

      if (picked.length === 0) {
        issues.push(`Chưa chọn việc làm cho ${target.name}.`);
      } else if (target.id === 'cactus' && picked.includes('Đặt nơi bóng râm hoặc có lưới che')) {
        issues.push('Cây xương rồng cần nhiều nắng, không đặt trong bóng râm.');
      } else if (target.id === 'orchid' && picked.includes('Đặt nơi có nhiều nắng')) {
        issues.push('Cây hoa lan dễ cháy lá dưới nắng gắt, hãy chọn bóng râm hoặc lưới che.');
      } else if (!picked.includes(target.requiredCards[0])) {
        issues.push(`Kiểm tra lại nhu cầu ánh sáng/nước quan trọng nhất của ${target.name}.`);
      }

      if (!reasonObj || !reasonObj.isGood) {
        issues.push(`Hãy chọn lời giải thích khoa học đúng cho ${target.name}.`);
      }
    }

    if (issues.length === 0) {
      soundEngine.playComplete();
      onCompleteTask('z3_level3_garden', 20, 2, 3, 'ban_tay_cham_soc');
      onTriggerBurst('+20 điểm · Nhà khoa học giải quyết vấn đề!');
      onGuideChange('Tuyệt vời! Em đã chăm sóc đúng cách cho từng loại cây!', 'celebrating');
      setL3Feedback({
        ok: true,
        message:
          'Xuất sắc! Em vừa lựa chọn đúng thẻ chăm sóc, vừa giải thích chính xác vì sao mỗi loài cây lại có cách chăm sóc khác nhau!',
      });
    } else {
      soundEngine.playTryAgain();
      onGuideChange('Hãy kiểm tra lại gợi ý cho từng loại cây nhé!', 'encouraging');
      setL3Feedback({
        ok: false,
        message: issues[0],
      });
    }
  };

  return (
    <section className="space-y-4">
      <div className="bg-white border border-[#E8E2C8] rounded-3xl p-4 sm:p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <img
              src={zoneScienceLabImg}
              alt="Thử thách khoa học"
              className="hidden sm:block w-24 h-16 rounded-2xl object-cover border border-[#FED7AA] shrink-0"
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
                Khu vực 3: Thử thách khoa học
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                Chủ đề: Vận dụng kiến thức qua 3 cấp độ Quan sát → Suy luận → Giải quyết vấn đề.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 bg-[#FFF4EB] p-1.5 rounded-2xl border border-[#FED7AA]">
            {[
              { id: 1 as const, label: 'Cấp 1: Quan sát' },
              { id: 2 as const, label: 'Cấp 2: Suy luận' },
              { id: 3 as const, label: 'Cấp 3: Giải quyết vấn đề' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setLevel(item.id);
                  soundEngine.playNavigate();
                }}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 ${
                  level === item.id
                    ? 'bg-[#FF9848] text-white shadow-sm'
                    : 'text-slate-700 hover:bg-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Level 1 */}
      {level === 1 && (
        <div className="bg-white border border-[#E8E2C8] rounded-3xl p-5 sm:p-6 shadow-sm space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-xl font-extrabold text-slate-900">
              Cấp độ 1 – Nhà khoa học quan sát
            </h3>
            <div className="flex gap-2">
              {LEVEL1_QUESTIONS.map((q, i) => (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => {
                    setL1Idx(i);
                    setL1Choice(null);
                    setL1Hint(false);
                  }}
                  className={`px-3.5 py-1.5 rounded-xl text-sm font-bold border ${
                    l1Idx === i
                      ? 'bg-[#FF9848] text-white border-[#FF9848]'
                      : completedTasks.includes(`z3_${q.id}`)
                      ? 'bg-[#EBF7EC] text-[#27672A] border-[#A7DFAA]'
                      : 'bg-white text-slate-700 border-slate-200'
                  }`}
                >
                  Câu {i + 1}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-5 bg-[#FFFDF4] border border-[#E8E2C8] rounded-3xl p-5 flex flex-col items-center justify-center">
              {l1Q.scene === 'watering' ? (
                <div className="flex flex-col items-center">
                  <svg viewBox="0 0 200 150" className="w-52 h-40" aria-label="Bạn nhỏ tưới cây">
                    <rect x="0" y="118" width="200" height="32" rx="8" fill="#BBF7D0" />
                    <path d="M126 95 L158 95 L152 124 L132 124 Z" fill="#D97745" />
                    <path d="M142 95 L142 70" stroke="#2E7D32" strokeWidth="5" strokeLinecap="round" />
                    <ellipse cx="132" cy="68" rx="12" ry="7" transform="rotate(-20 132 68)" fill="#55B85A" />
                    <ellipse cx="152" cy="68" rx="12" ry="7" transform="rotate(20 152 68)" fill="#55B85A" />
                    {/* Watering can */}
                    <rect x="44" y="42" width="44" height="34" rx="8" fill="#45B7E8" stroke="#0284C7" strokeWidth="2.5" />
                    <path d="M88 58 L114 48 L116 56 L88 68 Z" fill="#45B7E8" stroke="#0284C7" strokeWidth="2" />
                    <circle cx="118" cy="58" r="2.5" fill="#0284C7" />
                    <circle cx="126" cy="64" r="2.5" fill="#0284C7" />
                    <circle cx="132" cy="72" r="2.5" fill="#0284C7" />
                    <circle cx="122" cy="70" r="2.5" fill="#0284C7" />
                  </svg>
                  <p className="text-xs font-semibold text-slate-600">
                    Hình minh họa hoạt động chăm sóc cây
                  </p>
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <PlantVisualSVG plantId="cactus" className="w-28 h-28" />
                  <PlantVisualSVG plantId="waterlily" className="w-28 h-28" />
                </div>
              )}
            </div>

            <div className="md:col-span-7 space-y-4">
              <p className="text-lg font-bold text-slate-900">{l1Q.question}</p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setL1Hint((v) => !v)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#E0F2FE] text-[#0369A1] text-sm font-bold"
                >
                  <HelpCircle className="w-4 h-4" />
                  Gợi ý
                </button>
                {l1Choice !== null && l1Choice !== l1Q.correctIndex && (
                  <button
                    type="button"
                    onClick={() => setL1Choice(null)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FFF4EB] text-[#C2410C] text-sm font-bold"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Thử lại
                  </button>
                )}
              </div>
              {l1Hint && (
                <div className="p-3 rounded-2xl bg-[#F0F9FF] border border-[#BAE6FD] text-sm">
                  {l1Q.hint}
                </div>
              )}
              <div className="space-y-2.5">
                {l1Q.options.map((opt, idx) => {
                  const picked = l1Choice === idx;
                  const isCorrect = idx === l1Q.correctIndex;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleL1Answer(idx)}
                      className={`w-full text-left p-4 rounded-2xl border-2 font-medium transition-all ${
                        picked
                          ? isCorrect
                            ? 'bg-[#EBF7EC] border-[#55B85A] text-[#1E5622]'
                            : 'bg-[#FFF4EB] border-[#FF9848] text-[#9A3412]'
                          : 'bg-white border-slate-200 hover:border-[#FF9848]'
                      }`}
                    >
                      {String.fromCharCode(65 + idx)}. {opt}
                    </button>
                  );
                })}
              </div>
              {l1Choice === l1Q.correctIndex && (
                <div className="p-4 rounded-2xl bg-[#EBF7EC] border border-[#A7DFAA] text-sm text-[#1E5622] font-medium">
                  <strong>Giải thích:</strong> {l1Q.explanation}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Level 2 */}
      {level === 2 && (
        <div className="bg-white border border-[#E8E2C8] rounded-3xl p-5 sm:p-6 shadow-sm space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-xl font-extrabold text-slate-900">
              Cấp độ 2 – Nhà khoa học suy luận
            </h3>
            <div className="flex gap-2">
              {LEVEL2_QUESTIONS.map((q, i) => (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => {
                    setL2Idx(i);
                    setL2Choice(null);
                    setL2Reason(null);
                    setL2Hint(false);
                  }}
                  className={`px-3.5 py-1.5 rounded-xl text-sm font-bold border ${
                    l2Idx === i
                      ? 'bg-[#FF9848] text-white border-[#FF9848]'
                      : completedTasks.includes(`z3_${q.id}`)
                      ? 'bg-[#EBF7EC] text-[#27672A] border-[#A7DFAA]'
                      : 'bg-white text-slate-700 border-slate-200'
                  }`}
                >
                  Tình huống {i + 1}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-4 bg-[#FFFDF4] border border-[#E8E2C8] rounded-3xl p-5 flex flex-col items-center">
              {'plantId' in l2Q && l2Q.plantId ? (
                <PlantVisualSVG
                  plantId={l2Q.plantId}
                  mood={
                    l2Choice === l2Q.correctIndex &&
                    l2Reason === l2Q.correctReasonIndex
                      ? 'happy'
                      : 'sad'
                  }
                  className="w-40 h-40"
                />
              ) : (
                <AnimalVisualSVG
                  animalId={l2Q.animalId || 'chick'}
                  mood={
                    l2Choice === l2Q.correctIndex &&
                    l2Reason === l2Q.correctReasonIndex
                      ? 'happy'
                      : 'cold'
                  }
                  className="w-40 h-40"
                />
              )}
            </div>

            <div className="md:col-span-8 space-y-4">
              <p className="text-lg font-bold text-slate-900">{l2Q.question}</p>
              <button
                type="button"
                onClick={() => setL2Hint((v) => !v)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#E0F2FE] text-[#0369A1] text-sm font-bold"
              >
                <HelpCircle className="w-4 h-4" /> Gợi ý
              </button>
              {l2Hint && (
                <div className="p-3 rounded-2xl bg-[#F0F9FF] border border-[#BAE6FD] text-sm">
                  {l2Q.hint}
                </div>
              )}

              <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    1. Chọn việc làm đề xuất
                  </p>
                  {l2Q.options.map((opt, idx) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleL2Evaluate(idx, null)}
                      className={`w-full text-left p-3.5 rounded-2xl border-2 text-sm font-medium transition-all ${
                        l2Choice === idx
                          ? idx === l2Q.correctIndex
                            ? 'bg-[#EBF7EC] border-[#55B85A] text-[#1E5622]'
                            : 'bg-[#FFF4EB] border-[#FF9848] text-[#9A3412]'
                          : 'bg-white border-slate-200 hover:border-[#FF9848]'
                      }`}
                    >
                      {String.fromCharCode(65 + idx)}. {opt}
                    </button>
                  ))}
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    2. Giải thích vì sao em chọn cách này?
                  </p>
                  {l2Q.reasonOptions.map((r, idx) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => {
                        if (l2Choice !== null) {
                          handleL2Evaluate(l2Choice, idx);
                        } else {
                          setL2Reason(idx);
                        }
                      }}
                      className={`w-full text-left p-3.5 rounded-2xl border-2 text-sm font-medium transition-all ${
                        l2Reason === idx
                          ? idx === l2Q.correctReasonIndex
                            ? 'bg-[#EBF7EC] border-[#55B85A] text-[#1E5622]'
                            : 'bg-[#FFF4EB] border-[#FF9848] text-[#9A3412]'
                          : 'bg-white border-slate-200 hover:border-[#45B7E8]'
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>

              {l2Choice === l2Q.correctIndex &&
                l2Reason === l2Q.correctReasonIndex && (
                  <div className="p-4 rounded-2xl bg-[#EBF7EC] border border-[#A7DFAA] text-sm text-[#1E5622] font-medium">
                    <strong>Kết luận khoa học:</strong> {l2Q.explanation}
                  </div>
                )}
            </div>
          </div>
        </div>
      )}

      {/* Level 3 */}
      {level === 3 && (
        <div className="bg-white border border-[#E8E2C8] rounded-3xl p-5 sm:p-6 shadow-sm space-y-5">
          <div>
            <h3 className="text-xl font-extrabold text-slate-900">
              Cấp độ 3 – Nhà khoa học giải quyết vấn đề
            </h3>
            <p className="text-base text-slate-700 mt-1">
              Tình huống: “Một gia đình có <strong>vườn rau</strong>, một <strong>chậu hoa lan</strong> và một <strong>cây xương rồng</strong>. Em hãy chọn các thẻ việc làm và giải thích cách chăm sóc phù hợp cho từng loại cây.”
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {GARDEN_TARGETS.map((target) => {
              const picked = selectedCards[target.id] || [];
              const reasonPicked = selectedReasons[target.id] || '';
              return (
                <div
                  key={target.id}
                  className="rounded-3xl border border-[#E8E2C8] bg-[#FFFDF4] p-4 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <PlantVisualSVG
                        plantId={target.plantVisual}
                        className="w-16 h-16 shrink-0"
                      />
                      <h4 className="font-display font-bold text-lg text-slate-900">
                        {target.name}
                      </h4>
                    </div>

                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                      Chọn các thẻ việc làm phù hợp:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {CARE_ACTION_CARDS.map((card) => {
                        const active = picked.includes(card);
                        return (
                          <button
                            key={card}
                            type="button"
                            onClick={() => toggleGardenCard(target.id, card)}
                            className={`px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all text-left ${
                              active
                                ? 'bg-[#55B85A] text-white border-[#55B85A]'
                                : 'bg-white text-slate-700 border-slate-200 hover:border-[#55B85A]'
                            }`}
                          >
                            {card}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#E8E2C8]">
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                      Giải thích lý do lựa chọn:
                    </p>
                    <div className="space-y-2">
                      {target.reasonChoices.map((r) => (
                        <button
                          key={r.id}
                          type="button"
                          onClick={() => {
                            setL3Feedback(null);
                            setSelectedReasons((prev) => ({
                              ...prev,
                              [target.id]: r.id,
                            }));
                          }}
                          className={`w-full text-left p-2.5 rounded-xl border text-xs sm:text-sm transition-all ${
                            reasonPicked === r.id
                              ? 'bg-[#EEF8FD] border-[#45B7E8] text-slate-900 font-semibold'
                              : 'bg-white border-slate-200 text-slate-700'
                          }`}
                        >
                          {r.text}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
            <div className="md:col-span-8">
              <label
                htmlFor="l3-note"
                className="block text-sm font-bold text-slate-800 mb-1"
              >
                Nhận xét thêm bằng lời của em (tùy chọn):
              </label>
              <textarea
                id="l3-note"
                rows={2}
                value={studentNote}
                onChange={(e) => setStudentNote(e.target.value)}
                placeholder="Ví dụ: Em không tưới giống nhau vì xương rồng cần ít nước, hoa lan cần bóng râm..."
                className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-2 text-sm focus:outline-none focus:border-[#FF9848]"
              />
            </div>

            <div className="md:col-span-4 flex flex-col gap-2 items-start md:items-end">
              <button
                type="button"
                onClick={evaluateLevel3}
                className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-[#FF9848] hover:bg-[#EA7E2A] text-white font-display font-bold text-base shadow-sm transition-colors"
              >
                <Sparkles className="w-5 h-5" />
                Kiểm tra phương án & Giải thích
              </button>
              {completedTasks.includes('z3_level3_garden') && (
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#2E7D32]">
                  <CheckCircle2 className="w-4 h-4" /> Đã hoàn thành Cấp độ 3
                </span>
              )}
            </div>
          </div>

          {l3Feedback && (
            <div
              className={`p-4 rounded-2xl border text-sm sm:text-base font-medium ${
                l3Feedback.ok
                  ? 'bg-[#EBF7EC] border-[#A7DFAA] text-[#1E5622]'
                  : 'bg-[#FFF4EB] border-[#FDBA74] text-[#9A3412]'
              }`}
            >
              {l3Feedback.message}
            </div>
          )}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <div className="flex items-center gap-2 text-sm text-slate-600">
          <Lightbulb className="w-4 h-4 text-[#FF9848]" />
          <span>
            Suy luận từ nhu cầu sống giúp em tìm ra cách chăm sóc phù hợp cho từng tình huống!
          </span>
        </div>
        <button
          type="button"
          onClick={onGoNextZone}
          className="px-5 py-3 rounded-2xl bg-[#FFD34E] hover:bg-[#F5C229] text-slate-900 font-display font-bold text-base shadow-sm transition-colors whitespace-nowrap shrink-0"
        >
          Sang Khu vực 4: Đấu trường chăm sóc →
        </button>
      </div>
    </section>
  );
};
