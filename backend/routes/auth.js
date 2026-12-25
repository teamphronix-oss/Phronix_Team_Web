import { Router } from "express";
import passport from "../config/passport.js";
import { toClientUser } from "../models/User.js";

const router = Router();

// Pages that offer sign-in. After signing in, visitors go back to the one they
// started from; a fixed list means the redirect can't be pointed elsewhere.
const RETURN_PATHS = ["/downloads", "/projects", "/login"];

// Kicks off Google's OAuth consent screen.
router.get(
  "/google",
  (req, res, next) => {
    req.session.returnTo = RETURN_PATHS.includes(req.query.returnTo)
      ? req.query.returnTo
      : "/downloads";
    next();
  },
  passport.authenticate("google", { scope: ["profile", "email"] })
);

// Google redirects here after consent.
router.get(
  "/google/callback",
  passport.authenticate("google", {
    failureRedirect: `${process.env.CLIENT_URL}/login?error=auth_failed`,
    session: true,
  }),
  (req, res) => {
    const returnTo = req.session?.returnTo;
    if (returnTo) delete req.session.returnTo;
    res.redirect(
      `${process.env.CLIENT_URL}${RETURN_PATHS.includes(returnTo) ? returnTo : "/downloads"}`
    );
  },
  // Expired or reused sign-in links make Passport throw instead of using
  // failureRedirect, which would show visitors a page of raw JSON.
  // eslint-disable-next-line no-unused-vars
  (err, req, res, next) => {
    console.error("Google sign-in failed:", err.message);
    res.redirect(`${process.env.CLIENT_URL}/login?error=auth_failed`);
  }
);

// Returns the current session user, or 401 if not signed in.
router.get("/me", (req, res) => {
  if (!req.isAuthenticated || !req.isAuthenticated()) {
    return res.status(401).json({ user: null });
  }
  res.json({ user: toClientUser(req.user) });
});

router.post("/logout", (req, res) => {
  req.logout(() => {
    req.session = null;
    res.json({ ok: true });
  });
});

export default router;