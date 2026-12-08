import React, { useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw } from 'lucide-react';
import { MatchPair } from '../types';
import { soundEngine } from '../utils/sound';

interface MatchingBoardProps {
  title: string;
  leftHeader: string;
  rightHeader: string;
  pairs: MatchPair[];
  accentColor: string;
  isCompleted: boolean;
  onComplete: () => void;
  onGuideFeedback: (msg: string, good: boolean) => void;
}

export const MatchingBoard: React.FC<MatchingBoardProps> = ({
  title,
  leftHeader,
  rightHeader,
  pairs,
  accentColor,
  isCompleted,
  onComplete,
  onGuideFeedback,
}) => {
  const shuffledRight = useMemo(() => {
    const arr = [...pairs];
    // Deterministic-friendly shuffle on mount
    for (let i = arr.length - 1; i > 0; i--) {
      const j = (i * 7 + 3) % (i + 1);
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }, [pairs]);

  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>(
    isCompleted ? pairs.map((p) => p.id) : []
  );
  const [lastFeedback, setLastFeedback] = useState<{
    ok: boolean;
    text: string;
  } | null>(null);

  const handleRightClick = (rightPairId: string) => {
    if (!selectedLeft || matchedIds.includes(rightPairId)) return;

    if (selectedLeft === rightPairId) {
      const matched = pairs.find((p) => p.id === rightPairId);
      const next = [...matchedIds, rightPairId];
      setMatchedIds(next);
      setSelectedLeft(null);
      soundEngine.playSuccess();
      const msg = matched
        ? `Chính xác! ${matched.explanation}`
        : 'Tuyệt vời! Em đã nối đúng rồi!';
      setLastFeedback({ ok: true, text: msg });
      onGuideFeedback('Tuyệt vời! Em đã tìm ra đáp án!', true);

      if (next.length === pairs.length) {
        soundEngine.playComplete();
        onComplete();
      }
    } else {
      soundEngine.playTryAgain();
      setLastFeedback({
        ok: false,
        text: 'Chưa khớp rồi, em thử đọc lại và chọn cặp phù hợp hơn nhé!',
      });
      onGuideFeedback('Hãy suy nghĩ thêm một chút!', false);
    }
  };

  const handleDropOnRight = (
    e: React.DragEvent<HTMLButtonElement>,
    rightId: string
  ) => {
    e.preventDefault();
    const draggedLeftId = e.dataTransfer.getData('text/plain');
    if (!draggedLeftId) return;
    if (matchedIds.includes(rightId)) return;

    if (draggedLeftId === rightId) {
      const matched = pairs.find((p) => p.id === rightId);
      const next = [...matchedIds, rightId];
      setMatchedIds(next);
      setSelectedLeft(null);
      soundEngine.playSuccess();
      setLastFeedback({
        ok: true,
        text: matched ? `Chính xác! ${matched.explanation}` : 'Chính xác!',
      });
      onGuideFeedback('Tuyệt vời! Em đã tìm ra đáp án!', true);
      if (next.length === pairs.length) {
        soundEngine.playComplete();
        onComplete();
      }
    } else {
      soundEngine.playTryAgain();
      setLastFeedback({
        ok: false,
        text: 'Chưa khớp rồi, em thử quan sát lại xem nhu cầu nào tương ứng nhé!',
      });
      onGuideFeedback('Em thử quan sát thật kĩ nhé!', false);
    }
  };

  const resetGame = () => {
    setMatchedIds([]);
    setSelectedLeft(null);
    setLastFeedback(null);
  };

  const allMatched = matchedIds.length === pairs.length;

  return (
    <div className="bg-white border border-[#E8E2C8] rounded-3xl p-5 sm:p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h3 className="text-xl font-bold text-slate-900">{title}</h3>
          <p className="text-sm text-slate-600 mt-0.5">
            Chạm vào một thẻ bên trái rồi chạm thẻ tương ứng bên phải (hoặc kéo thả).
          </p>
        </div>
        <button
          type="button"
          onClick={resetGame}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors whitespace-nowrap shrink-0"
        >
          <RotateCcw className="w-4 h-4" />
          Làm lại
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        <div className="space-y-2.5">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500 px-1">
            {leftHeader}
          </p>
          {pairs.map((pair) => {
            const isMatched = matchedIds.includes(pair.id);
            const isSelected = selectedLeft === pair.id;
            return (
              <button
                key={pair.id}
                type="button"
                draggable={!isMatched}
                onDragStart={(e) => {
                  e.dataTransfer.setData('text/plain', pair.id);
                  setSelectedLeft(pair.id);
                }}
                disabled={isMatched}
                onClick={() => {
                  setSelectedLeft(pair.id);
                  setLastFeedback(null);
                }}
                style={{
                  borderColor: isSelected
                    ? accentColor
                    : isMatched
                    ? '#55B85A'
                    : undefined,
                }}
                className={`w-full text-left px-4 py-3.5 rounded-2xl border-2 font-semibold text-sm sm:text-base transition-all min-h-[52px] flex items-center justify-between gap-2 ${
                  isMatched
                    ? 'bg-[#EBF7EC] border-[#55B85A] text-[#27672A]'
                    : isSelected
                    ? 'bg-[#FFFDF4] shadow-md scale-[1.01] text-slate-900'
                    : 'bg-white border-slate-200 hover:border-slate-300 text-slate-800'
                }`}
              >
                <span>{pair.left}</span>
                {isMatched && <CheckCircle2 className="w-5 h-5 text-[#55B85A] shrink-0" />}
              </button>
            );
          })}
        </div>

        <div className="space-y-2.5">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500 px-1">
            {rightHeader}
          </p>
          {shuffledRight.map((pair) => {
            const isMatched = matchedIds.includes(pair.id);
            return (
              <button
                key={pair.id}
                type="button"
                disabled={isMatched}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => handleDropOnRight(e, pair.id)}
                onClick={() => handleRightClick(pair.id)}
                className={`w-full text-left px-4 py-3.5 rounded-2xl border-2 font-medium text-sm sm:text-base transition-all min-h-[52px] flex items-center justify-between gap-2 ${
                  isMatched
                    ? 'bg-[#EBF7EC] border-[#55B85A] text-[#27672A]'
                    : selectedLeft
                    ? 'bg-[#F8FAFC] border-dashed border-slate-400 hover:border-slate-700 text-slate-800 cursor-pointer'
                    : 'bg-white border-slate-200 text-slate-700'
                }`}
              >
                <span>{pair.right}</span>
                {isMatched && <CheckCircle2 className="w-5 h-5 text-[#55B85A] shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>

      {lastFeedback && (
        <div
          className={`mt-4 p-4 rounded-2xl border text-sm font-medium ${
            lastFeedback.ok
              ? 'bg-[#EBF7EC] border-[#A7DFAA] text-[#1E5622]'
              : 'bg-[#FFF4EB] border-[#FDBA74] text-[#9A3412]'
          }`}
        >
          {lastFeedback.text}
        </div>
      )}

      {allMatched && (
        <div className="mt-4 p-4 rounded-2xl bg-[#FFF9DB] border border-[#F5D76E] text-slate-900">
          <p className="font-display font-bold text-base text-[#8A5A00]">
            Hoàn thành ghép cặp (+20 điểm)
          </p>
          <p className="text-sm mt-1">
            Em đã hiểu rõ mối liên hệ giữa việc chăm sóc và nhu cầu sống! Hãy luôn thực hiện đúng với sự hướng dẫn của người lớn nhé.
          </p>
        </div>
      )}
    </div>
  );
};
