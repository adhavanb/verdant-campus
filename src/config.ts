// Global Configuration for Deployment
export const API_BASE_URL = "http://localhost/verdant-campus";

export const getFullUrl = (path: string) => {
  if (!path) return "";
  if (path.startsWith("http")) return path;
  if (path.startsWith("/images/") || path.startsWith("/news and event/") || path.startsWith("/src/assets/")) return path; // Serve from local folders
  
  // Ensure we don't have double slashes
  const cleanBase = API_BASE_URL.endsWith("/") ? API_BASE_URL.slice(0, -1) : API_BASE_URL;
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  const url = `${cleanBase}${cleanPath}`;
  
  // Fix double slashes like // except after http:
  return url.replace(/([^:]\/)\/+/g, "$1");
};
