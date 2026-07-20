// بيبني رابط الصورة الكامل من الـ path اللي راجع من Laravel (Storage::disk('public'))
export const imageUrl = (path) => {
  if (!path) return null;
  const base = (import.meta.env.VITE_API_URL || "http://10.216.11.184:8000/api").replace(
    "/api",
    ""
  );
  return `${base}/storage/${path}`;
};