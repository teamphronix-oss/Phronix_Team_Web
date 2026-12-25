// Asks Cloudinary for a resized, compressed copy of an uploaded image.
// Other URLs are returned unchanged.
export function sizedImage(url, width) {
  if (!url || !url.includes("res.cloudinary.com") || !url.includes("/upload/")) return url;
  return url.replace("/upload/", `/upload/f_auto,q_auto,c_limit,w_${width}/`);
}
