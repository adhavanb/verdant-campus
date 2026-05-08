export const getImage = (name: string, photo_url?: string | null) => {
  if (photo_url) return photo_url;
  const seedName = encodeURIComponent(name.replace(/Dr\.|Mr\.|Mrs\./gi, "").trim());
  return `https://api.dicebear.com/7.x/initials/svg?seed=${seedName}&backgroundColor=e5e7eb&textColor=000000`;
};
