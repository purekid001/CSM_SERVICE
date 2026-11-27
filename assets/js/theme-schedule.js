export const DEFAULT_THEME = 'default';
// Explicitly selected long-running campaigns stay active until the requested theme changes.
const ON_DEMAND_THEMES = new Set(['christmas-2028']);

// Seasonal windows use explicit Bangkok offsets. Update this one list each year.
export const THEME_SCHEDULES = Object.freeze({
  'loy-krathong': Object.freeze({
    start: '2026-11-01T00:00:00+07:00',
    endExclusive: '2026-12-01T00:00:00+07:00',
  }),
});

function toTimestamp(value) {
  const timestamp = value instanceof Date ? value.getTime() : new Date(value).getTime();
  return Number.isFinite(timestamp) ? timestamp : NaN;
}

export function isThemeScheduled(theme, at = new Date()) {
  const schedule = THEME_SCHEDULES[theme];
  if (!schedule) return theme === DEFAULT_THEME || ON_DEMAND_THEMES.has(theme);

  const current = toTimestamp(at);
  const start = toTimestamp(schedule.start);
  const endExclusive = toTimestamp(schedule.endExclusive);
  return Number.isFinite(current) && current >= start && current < endExclusive;
}

export function resolveScheduledTheme(requestedTheme = DEFAULT_THEME, at = new Date()) {
  if (!requestedTheme || requestedTheme === DEFAULT_THEME) return DEFAULT_THEME;
  return isThemeScheduled(requestedTheme, at) ? requestedTheme : DEFAULT_THEME;
}

export function applyScheduledTheme(root = document.body, requestedTheme = DEFAULT_THEME, at = new Date()) {
  if (!root) return DEFAULT_THEME;

  const activeTheme = resolveScheduledTheme(requestedTheme, at);
  root.dataset.themeRequested = requestedTheme;
  root.dataset.themeActive = activeTheme;

  if (activeTheme === DEFAULT_THEME) {
    delete root.dataset.theme;
  } else {
    root.dataset.theme = activeTheme;
  }

  return activeTheme;
}
