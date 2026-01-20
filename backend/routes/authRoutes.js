const express = require("express");
const router = express.Router();
const passport = require("passport");
const { signup, signin, forgotPassword, resetPassword, googleVerify } = require("../controllers/authController");

// Traditional auth routes
router.post("/signup", signup);
router.post("/signin", signin);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password/:token", resetPassword);

// Google OAuth routes
router.get("/google", passport.authenticate("google", {
  scope: ["profile", "email"]
}));

router.get("/google/callback", 
  passport.authenticate("google", { failureRedirect: "/signin" }),
  (req, res) => {
    // Generate JWT token for authenticated user
    const jwt = require("jsonwebtoken");
    const token = jwt.sign(
      { id: req.user._id },
      process.env.JWT_SECRET || "your-secret-key",
      { expiresIn: "7d" }
    );

    // Redirect to frontend with token
    const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3001';
    res.redirect(`${frontendUrl}/auth-success?token=${token}&user=${JSON.stringify({
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      profilePicture: req.user.profilePicture
    })}`);
  }
);

// Google token verification (for React OAuth)
router.post("/google-verify", googleVerify);

module.exports = router;
