const apiBaseUrl = (import.meta.env.VITE_API_URL || "http://localhost:8080").replace(/\/+$/, "");

export const apiUrl = (path) => `${apiBaseUrl}/api/${path.replace(/^\/+/, "")}`;
