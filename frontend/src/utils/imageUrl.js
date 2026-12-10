// ImageKit can resize and convert images on the fly (WebP/AVIF), so the
// browser downloads only what it needs instead of the full original upload.
export const sizedImage = (url, width) => {
  if (!url || !url.includes("ik.imagekit.io") || url.includes("tr=")) return url;
  const sep = url.includes("?") ? "&" : "?";
  return `${url}${sep}tr=w-${width},f-auto,q-80`;
};
