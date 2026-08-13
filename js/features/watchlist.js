// My List / Watchlist feature, persisted in localStorage.
import { showToast } from "../components/toast.js";

const LIST_KEY = "netflix_clone_mylist";

export function getWatchlist() {
  return JSON.parse(localStorage.getItem(LIST_KEY) || "[]");
}

function saveWatchlist(list) {
  localStorage.setItem(LIST_KEY, JSON.stringify(list));
}

export function isInWatchlist(movieId) {
  return getWatchlist().some((m) => m.id === movieId);
}

export function toggleWatchlist(movie) {
  const list = getWatchlist();
  const exists = list.some((m) => m.id === movie.id);

  if (exists) {
    const updated = list.filter((m) => m.id !== movie.id);
    saveWatchlist(updated);
    showToast("Movie removed from My List", "info");
    return false;
  }

  list.push(movie);
  saveWatchlist(list);
  showToast("Movie added to My List", "success");
  return true;
}
