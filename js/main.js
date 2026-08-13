import { movies } from "./data/movies.js";
import { faqs } from "./data/faq.js";
import { showToast } from "./components/toast.js";
import { getCurrentUser, isLoggedIn, signIn, signUp, logout } from "./features/authentication.js";
import { getWatchlist, isInWatchlist, toggleWatchlist } from "./features/watchlist.js";
import { getHistory, addToHistory } from "./features/history.js";

/* ---------------------------------------------------------
   DOM references
--------------------------------------------------------- */
const navbar = document.getElementById("navbar");
const themeToggle = document.getElementById("themeToggle");

const signInBtn = document.getElementById("signInBtn");
const profileWrapper = document.getElementById("profileWrapper");
const profileTrigger = document.getElementById("profileTrigger");
const profileDropdown = document.getElementById("profileDropdown");
const profileAvatar = document.getElementById("profileAvatar");
const profileName = document.getElementById("profileName");
const logoutBtn = document.getElementById("logoutBtn");
const myListLink = document.getElementById("myListLink");
const historyLink = document.getElementById("historyLink");

const authModal = document.getElementById("authModal");
const authModalClose = document.getElementById("authModalClose");
const signInView = document.getElementById("signInView");
const signUpView = document.getElementById("signUpView");
const signInForm = document.getElementById("signInForm");
const signUpForm = document.getElementById("signUpForm");
const showSignUp = document.getElementById("showSignUp");
const showSignIn = document.getElementById("showSignIn");
const signInError = document.getElementById("signInError");
const signUpError = document.getElementById("signUpError");

const getStartedForm = document.getElementById("getStartedForm");

const trendingTrack = document.getElementById("trendingTrack");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const searchEmpty = document.getElementById("searchEmpty");

const movieModal = document.getElementById("movieModal");
const movieModalClose = document.getElementById("movieModalClose");
const modalPoster = document.getElementById("modalPoster");
const modalTitle = document.getElementById("modalTitle");
const modalYear = document.getElementById("modalYear");
const modalRating = document.getElementById("modalRating");
const modalGenre = document.getElementById("modalGenre");
const modalDesc = document.getElementById("modalDesc");
const modalPlayBtn = document.getElementById("modalPlayBtn");
const modalListBtn = document.getElementById("modalListBtn");

const myListPanel = document.getElementById("myListPanel");
const myListGrid = document.getElementById("myListGrid");
const myListEmpty = document.getElementById("myListEmpty");

const historyPanel = document.getElementById("historyPanel");
const historyGrid = document.getElementById("historyGrid");
const historyEmpty = document.getElementById("historyEmpty");

const faqList = document.getElementById("faqList");

let activeMovie = null;

/* ---------------------------------------------------------
   Theme (Dark / Light) — persisted in localStorage
--------------------------------------------------------- */
function applyTheme(theme) {
  document.body.classList.toggle("light-theme", theme === "light");
  themeToggle.textContent = theme === "light" ? "☀️" : "🌙";
}

function initTheme() {
  const saved = localStorage.getItem("netflix_clone_theme") || "dark";
  applyTheme(saved);
}

themeToggle.addEventListener("click", () => {
  const isLight = document.body.classList.contains("light-theme");
  const next = isLight ? "dark" : "light";
  applyTheme(next);
  localStorage.setItem("netflix_clone_theme", next);
});

/* ---------------------------------------------------------
   Navbar scroll effect
--------------------------------------------------------- */
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 40);
});

/* ---------------------------------------------------------
   Authentication UI
--------------------------------------------------------- */
function refreshAuthUI() {
  const user = getCurrentUser();
  if (user) {
    signInBtn.classList.add("hidden");
    profileWrapper.classList.remove("hidden");
    profileName.textContent = user.name || user.email;
    profileAvatar.textContent = (user.name || user.email).charAt(0).toUpperCase();
  } else {
    signInBtn.classList.remove("hidden");
    profileWrapper.classList.add("hidden");
    myListPanel.classList.add("hidden");
    historyPanel.classList.add("hidden");
  }
}

function openAuthModal(view = "signin") {
  authModal.classList.add("active");
  toggleAuthView(view);
}

function closeAuthModal() {
  authModal.classList.remove("active");
  signInError.textContent = "";
  signUpError.textContent = "";
  signInForm.reset();
  signUpForm.reset();
}

function toggleAuthView(view) {
  signInView.classList.toggle("hidden", view !== "signin");
  signUpView.classList.toggle("hidden", view !== "signup");
}

signInBtn.addEventListener("click", () => openAuthModal("signin"));
authModalClose.addEventListener("click", closeAuthModal);
authModal.addEventListener("click", (e) => {
  if (e.target === authModal) closeAuthModal();
});
showSignUp.addEventListener("click", () => toggleAuthView("signup"));
showSignIn.addEventListener("click", () => toggleAuthView("signin"));

signInForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("signInEmail").value.trim();
  const password = document.getElementById("signInPassword").value;
  const result = signIn({ email, password });
  if (result.success) {
    closeAuthModal();
    refreshAuthUI();
  } else {
    signInError.textContent = result.message;
  }
});

signUpForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("signUpName").value.trim();
  const email = document.getElementById("signUpEmail").value.trim();
  const password = document.getElementById("signUpPassword").value;
  const result = signUp({ name, email, password });
  if (result.success) {
    closeAuthModal();
    refreshAuthUI();
  } else {
    signUpError.textContent = result.message;
  }
});

logoutBtn.addEventListener("click", () => {
  logout();
  profileWrapper.classList.remove("open");
  refreshAuthUI();
});

profileTrigger.addEventListener("click", () => {
  profileWrapper.classList.toggle("open");
});

document.addEventListener("click", (e) => {
  if (!profileWrapper.contains(e.target)) {
    profileWrapper.classList.remove("open");
  }
});

/* Hero "Get Started" — opens sign up prefilled with the email */
getStartedForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("heroEmail").value.trim();
  openAuthModal("signup");
  document.getElementById("signUpEmail").value = email;
});

/* ---------------------------------------------------------
   Trending movies rendering + slider
--------------------------------------------------------- */
function renderMovieCard(movie, rank) {
  const card = document.createElement("div");
  card.className = "movie-card";
  card.dataset.id = movie.id;

  card.innerHTML = `
    <img src="${movie.image}" alt="${movie.title} poster" loading="lazy" />
    ${rank ? `<span class="movie-rank">${rank}</span>` : ""}
    <button class="movie-list-btn ${isInWatchlist(movie.id) ? "active" : ""}" aria-label="Toggle My List">
      ${isInWatchlist(movie.id) ? "✓" : "+"}
    </button>
    <div class="movie-card-info">
      <p class="movie-card-title">${movie.title}</p>
    </div>
  `;

  card.querySelector(".movie-list-btn").addEventListener("click", (e) => {
    e.stopPropagation();
    const nowActive = toggleWatchlist(movie);
    e.currentTarget.classList.toggle("active", nowActive);
    e.currentTarget.textContent = nowActive ? "✓" : "+";
    renderMyList();
  });

  card.addEventListener("click", () => openMovieModal(movie));

  return card;
}

function renderTrending(list = movies) {
  trendingTrack.innerHTML = "";
  list.forEach((movie, index) => {
    trendingTrack.appendChild(renderMovieCard(movie, index + 1));
  });
}

prevBtn.addEventListener("click", () => {
  trendingTrack.scrollBy({ left: -600, behavior: "smooth" });
});

nextBtn.addEventListener("click", () => {
  trendingTrack.scrollBy({ left: 600, behavior: "smooth" });
});

/* ---------------------------------------------------------
   Search
--------------------------------------------------------- */
function performSearch() {
  const query = searchInput.value.trim().toLowerCase();

  if (!query) {
    renderTrending(movies);
    searchEmpty.style.display = "none";
    return;
  }

  const results = movies.filter((m) => m.title.toLowerCase().includes(query));
  renderTrending(results);
  searchEmpty.style.display = results.length === 0 ? "block" : "none";
}

searchBtn.addEventListener("click", performSearch);
searchInput.addEventListener("input", performSearch);

/* ---------------------------------------------------------
   Movie Details Modal
--------------------------------------------------------- */
function openMovieModal(movie) {
  activeMovie = movie;
  modalPoster.src = movie.image;
  modalPoster.alt = `${movie.title} poster`;
  modalTitle.textContent = movie.title;
  modalYear.textContent = movie.year;
  modalRating.textContent = `★ ${movie.rating}`;
  modalGenre.textContent = movie.genre;
  modalDesc.textContent = movie.description;

  const inList = isInWatchlist(movie.id);
  modalListBtn.textContent = inList ? "✓ In My List" : "+ My List";

  movieModal.classList.add("active");
}

function closeMovieModal() {
  movieModal.classList.remove("active");
  activeMovie = null;
}

movieModalClose.addEventListener("click", closeMovieModal);
movieModal.addEventListener("click", (e) => {
  if (e.target === movieModal) closeMovieModal();
});

modalPlayBtn.addEventListener("click", () => {
  if (!activeMovie) return;
  addToHistory(activeMovie);
  showToast(`Now playing: ${activeMovie.title}`, "success");
  renderHistory();
});

modalListBtn.addEventListener("click", () => {
  if (!activeMovie) return;
  const nowActive = toggleWatchlist(activeMovie);
  modalListBtn.textContent = nowActive ? "✓ In My List" : "+ My List";
  renderTrending(
    searchInput.value.trim() ? movies.filter((m) => m.title.toLowerCase().includes(searchInput.value.trim().toLowerCase())) : movies
  );
  renderMyList();
});

/* ---------------------------------------------------------
   My List / Watch History panels
--------------------------------------------------------- */
function renderMyList() {
  const list = getWatchlist();
  myListGrid.innerHTML = "";
  myListEmpty.classList.toggle("hidden", list.length > 0);
  list.forEach((movie) => myListGrid.appendChild(renderMovieCard(movie)));
}

function renderHistory() {
  const history = getHistory();
  historyGrid.innerHTML = "";
  historyEmpty.classList.toggle("hidden", history.length > 0);
  history.forEach((movie) => historyGrid.appendChild(renderMovieCard(movie)));
}

myListLink.addEventListener("click", () => {
  profileWrapper.classList.remove("open");
  historyPanel.classList.add("hidden");
  myListPanel.classList.remove("hidden");
  renderMyList();
  myListPanel.scrollIntoView({ behavior: "smooth" });
});

historyLink.addEventListener("click", () => {
  profileWrapper.classList.remove("open");
  myListPanel.classList.add("hidden");
  historyPanel.classList.remove("hidden");
  renderHistory();
  historyPanel.scrollIntoView({ behavior: "smooth" });
});

/* ---------------------------------------------------------
   FAQ accordion
--------------------------------------------------------- */
function renderFaq() {
  faqList.innerHTML = "";
  faqs.forEach((item, index) => {
    const el = document.createElement("div");
    el.className = "faq-item";
    el.innerHTML = `
      <button class="faq-question" aria-expanded="false">
        <span>${item.question}</span>
        <span class="faq-icon">+</span>
      </button>
      <div class="faq-answer">${item.answer}</div>
    `;
    const question = el.querySelector(".faq-question");
    question.addEventListener("click", () => {
      const isOpen = el.classList.toggle("open");
      question.setAttribute("aria-expanded", String(isOpen));
    });
    faqList.appendChild(el);
  });
}

/* ---------------------------------------------------------
   Init
--------------------------------------------------------- */
function init() {
  initTheme();
  refreshAuthUI();
  renderTrending(movies);
  renderFaq();
  renderMyList();
  renderHistory();
}

init();
