import axios from "axios";

// ─── Base instance ────────────────────────────────────────────────────────────
const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  headers: { "Content-Type": "application/json" },
});

// ─── Request interceptor (add auth token if needed) ───────────────────────────
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ─── Response interceptor ─────────────────────────────────────────────────────
API.interceptors.response.use(
  (res) => res.data,
  (err) => {
    console.error("API Error:", err.response?.data || err.message);
    return Promise.reject(err.response?.data || err);
  }
);

// ─── Students ─────────────────────────────────────────────────────────────────
export const studentAPI = {
  getAll:  ()         => API.get("/students"),
  getById: (id)       => API.get(`/students/${id}`),
  create:  (data)     => API.post("/students", data),
  update:  (id, data) => API.put(`/students/${id}`, data),
  delete:  (id)       => API.delete(`/students/${id}`),
};

// ─── Modules ──────────────────────────────────────────────────────────────────
export const moduleAPI = {
  getAll:         ()                    => API.get("/modules"),
  getById:        (id)                  => API.get(`/modules/${id}`),
  create:         (data)                => API.post("/modules", data),
  update:         (id, data)            => API.put(`/modules/${id}`, data),
  delete:         (id)                  => API.delete(`/modules/${id}`),
  getStudents:    (id)                  => API.get(`/modules/${id}/students`),
  assignStudents: (id, studentIds)      => API.post(`/modules/${id}/assign`, { studentIds }),
  removeStudent:  (moduleId, studentId) => API.delete(`/modules/${moduleId}/unassign/${studentId}`),
};

export default API;
