// Global Configuration for Deployment
export const API_BASE_URL = "http://localhost/verdant-campus";

export const getFullUrl = (path: string) => {
  if (!path) return "";
  if (path.startsWith("http")) return path;
  // Ensure we don't have double slashes
  const cleanBase = API_BASE_URL.endsWith("/") ? API_BASE_URL.slice(0, -1) : API_BASE_URL;
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${cleanBase}${cleanPath}`;
};
