export const TOKEN_KEY = "puc_jwt";
export function isLoggedIn() { return !!localStorage.getItem(TOKEN_KEY); }
export function logout() { localStorage.removeItem(TOKEN_KEY); }
