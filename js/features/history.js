// Watch history feature, persisted in localStorage.
const HISTORY_KEY = "netflix_clone_history";
const MAX_HISTORY = 40;

export function getHistory() {
  return JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
}

function saveHistory(history) {
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
}

export function addToHistory(movie) {
  let history = getHistory();
  history = history.filter((m) => m.id !== movie.id);
  history.unshift({ ...movie, watchedAt: new Date().toISOString() });
  if (history.length > MAX_HISTORY) {
    history = history.slice(0, MAX_HISTORY);
  }
  saveHistory(history);
}

export function clearHistory() {
  saveHistory([]);
}
