// Global Configuration for Deployment
export const API_BASE_URL = "http://localhost/verdant-campus";

export const getFullUrl = (path: string) => {
  if (!path) return "";
  if (path.startsWith("http")) return path;
  
  // If it's a Vite asset path (starts with /src/ or @fs/ etc in dev)
  if (path.startsWith("/src/") || path.startsWith("/@fs/") || path.includes("node_modules")) return path;
  
  // Clean the path: remove leading slashes and common prefixes that shouldn't be there for API serving
  let cleanPath = path.startsWith("/") ? path.slice(1) : path;
  
  // If the path starts with assets/ but it's not a Vite path, 
  // it might be an old DB entry. We should check if it should be served from the API.
  // Usually, API served files are in 'uploads/'
  
  const cleanBase = API_BASE_URL.endsWith("/") ? API_BASE_URL.slice(0, -1) : API_BASE_URL;
  return `${cleanBase}/${cleanPath}`;
};
