const BASE = import.meta.env.VITE_API_BASE || "http://puc.ac.bd:8016/api";
const TOKEN_KEY = "puc_jwt";

export async function getPrograms() {
    const res = await fetch(`${BASE}/Basic/get_all_programs`);
    if (!res.ok) throw new Error("Failed to fetch programs");
    return res.json();
}

export async function loginStudent(payload) {
    const res = await fetch(`${BASE}/Auth/student_login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Login failed");
    return data;
}

export function saveToken(token) { localStorage.setItem(TOKEN_KEY, token); }
export function readToken() { return localStorage.getItem(TOKEN_KEY); }
export function clearToken() { localStorage.removeItem(TOKEN_KEY); }

export async function getProfile() {
    const token = readToken();
    if (!token) throw new Error("No token found, please login");
    const res = await fetch(`${BASE}/Auth/get_auth`, {
        headers: { Authorization: `Bearer ${token}` }
    });
    if (!res.ok) throw new Error("Failed to fetch profile");
    return res.json();
}
