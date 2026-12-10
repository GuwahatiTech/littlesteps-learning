import { WorldAgeLevel, WorldCategoryId, WorldActivityType, WorldExplorerProgress } from '../types/worldExplorer';

export const WORLD_EXPLORER_STORAGE_KEY = 'littlesteps_world_explorer_v1';

const DEFAULT_PROGRESS: WorldExplorerProgress = {
  stars: 0,
  exploredItemIds: [],
  completedActivities: [],
  preferredAgeLevel: '4-5',
};

function isValidAgeLevel(value: unknown): value is WorldAgeLevel {
  return value === '4-5' || value === '5-6' || value === '7-8';
}

export function loadWorldExplorerProgress(): WorldExplorerProgress {
  if (typeof window === 'undefined' || !window.localStorage) {
    return { ...DEFAULT_PROGRESS };
  }
  try {
    const raw = window.localStorage.getItem(WORLD_EXPLORER_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PROGRESS };
    const parsed = JSON.parse(raw) as Partial<WorldExplorerProgress>;
    return {
      stars: typeof parsed.stars === 'number' && Number.isFinite(parsed.stars) && parsed.stars >= 0 ? parsed.stars : 0,
      exploredItemIds: Array.isArray(parsed.exploredItemIds)
        ? parsed.exploredItemIds.filter((id): id is string => typeof id === 'string')
        : [],
      completedActivities: Array.isArray(parsed.completedActivities)
        ? parsed.completedActivities.filter((id): id is string => typeof id === 'string')
        : [],
      preferredAgeLevel: isValidAgeLevel(parsed.preferredAgeLevel) ? parsed.preferredAgeLevel : '4-5',
    };
  } catch {
    return { ...DEFAULT_PROGRESS };
  }
}

export function saveWorldExplorerProgress(progress: WorldExplorerProgress): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(WORLD_EXPLORER_STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota or private-mode write errors safely
  }
}

export function recordExploredItem(
  current: WorldExplorerProgress,
  itemId: string
): WorldExplorerProgress {
  if (current.exploredItemIds.includes(itemId)) {
    return current;
  }
  const updated: WorldExplorerProgress = {
    ...current,
    exploredItemIds: [...current.exploredItemIds, itemId],
    stars: current.stars + 1,
  };
  saveWorldExplorerProgress(updated);
  return updated;
}

export function makeActivityProgressKey(
  categoryId: WorldCategoryId,
  activityType: WorldActivityType,
  ageLevel: WorldAgeLevel
): string {
  return `${categoryId}:${activityType}:${ageLevel}`;
}

export function recordCompletedActivity(
  current: WorldExplorerProgress,
  categoryId: WorldCategoryId,
  activityType: WorldActivityType,
  ageLevel: WorldAgeLevel,
  starsEarned: number
): WorldExplorerProgress {
  const key = makeActivityProgressKey(categoryId, activityType, ageLevel);
  const alreadyCompleted = current.completedActivities.includes(key);
  const updated: WorldExplorerProgress = {
    ...current,
    completedActivities: alreadyCompleted
      ? current.completedActivities
      : [...current.completedActivities, key],
    stars: current.stars + Math.max(1, Math.min(5, Math.round(starsEarned))),
  };
  saveWorldExplorerProgress(updated);
  return updated;
}

export function updatePreferredAgeLevel(
  current: WorldExplorerProgress,
  ageLevel: WorldAgeLevel
): WorldExplorerProgress {
  const updated: WorldExplorerProgress = {
    ...current,
    preferredAgeLevel: ageLevel,
  };
  saveWorldExplorerProgress(updated);
  return updated;
}
