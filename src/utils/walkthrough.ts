export const WALKTHROUGH_STORAGE_KEY = 'cyber_nexus_walkthrough_steps_v1';

export type WalkthroughProgressMap = Record<string, number[]>;

export function toggleWalkthroughStep(
  map: WalkthroughProgressMap,
  lessonId: string,
  stepIndex: number,
  totalSteps: number,
): { nextMap: WalkthroughProgressMap; allDone: boolean; completedCount: number } {
  const current = new Set(map[lessonId] ?? []);
  if (current.has(stepIndex)) {
    current.delete(stepIndex);
  } else {
    current.add(stepIndex);
  }
  const sorted = Array.from(current)
    .filter((i) => i >= 0 && i < totalSteps)
    .sort((a, b) => a - b);

  const nextMap: WalkthroughProgressMap = {
    ...map,
    [lessonId]: sorted,
  };

  return {
    nextMap,
    allDone: totalSteps > 0 && sorted.length === totalSteps,
    completedCount: sorted.length,
  };
}

export function loadWalkthroughProgress(): WalkthroughProgressMap {
  try {
    const raw = window.localStorage.getItem(WALKTHROUGH_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    return parsed as WalkthroughProgressMap;
  } catch {
    return {};
  }
}

export function saveWalkthroughProgress(map: WalkthroughProgressMap): void {
  try {
    window.localStorage.setItem(WALKTHROUGH_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage quota or privacy-mode errors cleanly.
  }
}
