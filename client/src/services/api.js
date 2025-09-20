import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json"
  }
});

// Automatically attach token if present in localStorage (fallback)
const raw = localStorage.getItem("career_user");
if (raw) {
  try {
    const user = JSON.parse(raw);
    if (user?.token) api.defaults.headers.common["Authorization"] = `Bearer ${user.token}`;
  } catch (e) {}
}

export default api;
