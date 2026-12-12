const STORAGE_PREFIX = "conecta-lab-html-progress";

const createFallback = () => ({
  completed: [],
  drafts: {},
  lastActivity: null,
});

const resolveKey = (userId) =>
  userId ? `${STORAGE_PREFIX}:${userId}` : `${STORAGE_PREFIX}:guest`;

const normalizeProgress = (raw) => {
  const base = createFallback();
  if (!raw || typeof raw !== "object") return base;

  return {
    completed: Array.isArray(raw.completed)
      ? [...new Set(raw.completed.filter((slug) => typeof slug === "string"))]
      : base.completed,
    drafts:
      raw.drafts && typeof raw.drafts === "object" && !Array.isArray(raw.drafts)
        ? raw.drafts
        : base.drafts,
    lastActivity: raw.lastActivity || null,
  };
};

export function getProgress(userId = null) {
  try {
    const raw = localStorage.getItem(resolveKey(userId));
    if (!raw) return createFallback();
    return normalizeProgress(JSON.parse(raw));
  } catch {
    return createFallback();
  }
}

export function saveProgress(progress, userId = null) {
  try {
    const normalized = normalizeProgress(progress);
    localStorage.setItem(resolveKey(userId), JSON.stringify(normalized));
    return true;
  } catch {
    return false;
  }
}

export function saveDraft(slug, code, userId = null) {
  const current = getProgress(userId);
  const next = {
    ...current,
    drafts: { ...current.drafts, [slug]: code },
    lastActivity: { slug, updatedAt: new Date().toISOString() },
  };
  saveProgress(next, userId);
  return next;
}

export function markChallengeCompleted(slug, userId = null) {
  const current = getProgress(userId);
  const completed = current.completed.includes(slug)
    ? current.completed
    : [...current.completed, slug];
  const next = {
    ...current,
    completed,
    lastActivity: { slug, updatedAt: new Date().toISOString() },
  };
  saveProgress(next, userId);
  return next;
}