import { useEffect, useState } from 'react';
import { BADGES } from '../data/curriculum';
import { CarePlan, JournalEntry, LearningProgress } from '../types';
import { soundEngine } from '../utils/sound';

const STORAGE_KEY = 'nha_khoa_hoc_nhi_progress_v1';

const DEFAULT_PROGRESS: LearningProgress = {
  studentName: '',
  score: 0,
  stars: 0,
  completedTasks: [],
  completedZones: [],
  badges: [],
  arenaBestScore: 0,
  arenaPlays: 0,
  carePlans: [],
  journalEntries: [],
  soundEnabled: true,
};

export function useLearningProgress() {
  const [progress, setProgress] = useState<LearningProgress>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...DEFAULT_PROGRESS, ...JSON.parse(saved) };
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_PROGRESS;
  });

  useEffect(() => {
    soundEngine.setEnabled(progress.soundEnabled);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore storage quota errors
    }
  }, [progress]);

  const setStudentName = (name: string) => {
    setProgress((prev) => ({ ...prev, studentName: name }));
  };

  const toggleSound = () => {
    setProgress((prev) => {
      const next = !prev.soundEnabled;
      soundEngine.setEnabled(next);
      return { ...prev, soundEnabled: next };
    });
  };

  const completeTask = (
    taskId: string,
    points: number,
    starsEarned = 1,
    zoneId?: number,
    badgeToUnlock?: string
  ) => {
    setProgress((prev) => {
      const alreadyDone = prev.completedTasks.includes(taskId);
      const nextTasks = alreadyDone
        ? prev.completedTasks
        : [...prev.completedTasks, taskId];

      const nextScore = alreadyDone ? prev.score : prev.score + points;
      const nextStars = alreadyDone ? prev.stars : prev.stars + starsEarned;

      const nextZones =
        zoneId && !prev.completedZones.includes(zoneId)
          ? [...prev.completedZones, zoneId]
          : prev.completedZones;

      const nextBadges = new Set(prev.badges);
      if (badgeToUnlock) nextBadges.add(badgeToUnlock);
      if (nextZones.length >= 5) {
        nextBadges.add('nha_khoa_hoc_nhi');
      }

      return {
        ...prev,
        score: nextScore,
        stars: nextStars,
        completedTasks: nextTasks,
        completedZones: nextZones,
        badges: Array.from(nextBadges),
      };
    });
  };

  const recordArenaResult = (roundScore: number) => {
    setProgress((prev) => {
      const nextBadges = new Set(prev.badges);
      if (roundScore >= 50) nextBadges.add('nha_khoa_hoc_nhi');
      if (roundScore >= 80) nextBadges.add('ban_tay_cham_soc');

      const taskDone = prev.completedTasks.includes('zone4_arena_completed');
      const nextTasks = taskDone
        ? prev.completedTasks
        : [...prev.completedTasks, 'zone4_arena_completed'];
      const nextZones = prev.completedZones.includes(4)
        ? prev.completedZones
        : [...prev.completedZones, 4];

      // Add round score if higher or first time bonus
      const scoreGain =
        roundScore > prev.arenaBestScore
          ? roundScore - prev.arenaBestScore
          : 0;
      const starsGain = roundScore >= 50 && !taskDone ? 2 : 0;

      if (nextZones.length >= 5) nextBadges.add('nha_khoa_hoc_nhi');

      return {
        ...prev,
        score: prev.score + scoreGain + (taskDone ? 0 : 10),
        stars: prev.stars + starsGain,
        arenaBestScore: Math.max(prev.arenaBestScore, roundScore),
        arenaPlays: prev.arenaPlays + 1,
        completedTasks: nextTasks,
        completedZones: nextZones,
        badges: Array.from(nextBadges),
      };
    });
  };

  const saveCarePlan = (plan: CarePlan) => {
    setProgress((prev) => {
      const existingIdx = prev.carePlans.findIndex((p) => p.id === plan.id);
      const nextPlans =
        existingIdx >= 0
          ? prev.carePlans.map((p) => (p.id === plan.id ? plan : p))
          : [plan, ...prev.carePlans];

      const taskDone = prev.completedTasks.includes('zone5_care_plan_saved');
      const nextTasks = taskDone
        ? prev.completedTasks
        : [...prev.completedTasks, 'zone5_care_plan_saved'];
      const nextZones = prev.completedZones.includes(5)
        ? prev.completedZones
        : [...prev.completedZones, 5];

      const nextBadges = new Set(prev.badges);
      nextBadges.add('kien_truc_su_su_song');
      if (nextZones.length >= 5) nextBadges.add('nha_khoa_hoc_nhi');

      return {
        ...prev,
        carePlans: nextPlans,
        score: taskDone ? prev.score : prev.score + 30,
        stars: taskDone ? prev.stars : prev.stars + 3,
        completedTasks: nextTasks,
        completedZones: nextZones,
        badges: Array.from(nextBadges),
      };
    });
  };

  const addJournalEntry = (entry: JournalEntry) => {
    setProgress((prev) => {
      const taskDone = prev.completedTasks.includes('zone5_journal_added');
      return {
        ...prev,
        journalEntries: [entry, ...prev.journalEntries],
        score: taskDone ? prev.score : prev.score + 10,
        stars: taskDone ? prev.stars : prev.stars + 1,
        completedTasks: taskDone
          ? prev.completedTasks
          : [...prev.completedTasks, 'zone5_journal_added'],
      };
    });
  };

  const resetProgress = () => {
    setProgress({ ...DEFAULT_PROGRESS, studentName: progress.studentName });
  };

  const totalMissionTarget = 14;
  const completionPercent = Math.min(
    100,
    Math.round((progress.completedTasks.length / totalMissionTarget) * 100)
  );

  const unlockedBadgesList = BADGES.filter((b) =>
    progress.badges.includes(b.id)
  );

  return {
    progress,
    totalMissionTarget,
    completionPercent,
    unlockedBadgesList,
    setStudentName,
    toggleSound,
    completeTask,
    recordArenaResult,
    saveCarePlan,
    addJournalEntry,
    resetProgress,
  };
}
