// Videos from the Phronix YouTube channel. The Projects page shows videos added
// in the admin panel first, then fills the row from this list.
const video = (id, title) => ({
  id,
  title,
  url: `https://www.youtube.com/watch?v=${id}`,
  thumbnail_url: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
});

export const youtubeVideos = [
  video("_TkGB1H2CUg", "Doctify: clinic management software"),
  video("0kT_IfRv7jw", "Why every business owner needs an e-commerce website"),
  video("_AGwOj8xTCM", "How to improve customer service using AI"),
];

export default youtubeVideos;
