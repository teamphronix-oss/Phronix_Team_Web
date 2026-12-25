import { makeDownloadRouter } from "./_makeDownloadRouter.js";

// Anyone with a Google account can press "Request download", so requests go to
// the team for approval instead of emailing the file link straight away. This
// matches student downloads.
const router = makeDownloadRouter({
  projectType: "client",
  table: "client_downloadable_projects",
  supportsYoutube: true,
  adminNotifyOnRequest: true,
  manualReviewTtlMinutes: 21600, // 15 days
});

export default router;
