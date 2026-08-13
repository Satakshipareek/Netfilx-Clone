// Frontend/demo authentication using localStorage.
// NOTE: this is not a production-grade or secure authentication system.
import { showToast } from "../components/toast.js";

const USERS_KEY = "netflix_clone_users";
const SESSION_KEY = "netflix_clone_session";

function getUsers() {
  return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function getCurrentUser() {
  const raw = localStorage.getItem(SESSION_KEY);
  return raw ? JSON.parse(raw) : null;
}

export function isLoggedIn() {
  return !!getCurrentUser();
}

export function signUp({ name, email, password }) {
  if (!name || !email || !password) {
    return { success: false, message: "Please fill all fields." };
  }
  const users = getUsers();
  if (users.some((u) => u.email === email)) {
    return { success: false, message: "An account with this email already exists." };
  }
  const user = { name, email, password };
  users.push(user);
  saveUsers(users);
  localStorage.setItem(SESSION_KEY, JSON.stringify({ name, email }));
  showToast("Account created. Welcome!", "success");
  return { success: true, user };
}

export function signIn({ email, password }) {
  if (!email || !password) {
    return { success: false, message: "Please fill all fields." };
  }
  const users = getUsers();
  const match = users.find((u) => u.email === email && u.password === password);
  if (!match) {
    showToast("Invalid credentials", "error");
    return { success: false, message: "Invalid email or password." };
  }
  localStorage.setItem(SESSION_KEY, JSON.stringify({ name: match.name, email: match.email }));
  showToast("Login successful", "success");
  return { success: true, user: match };
}

export function logout() {
  localStorage.removeItem(SESSION_KEY);
  showToast("Logout successful", "success");
}
