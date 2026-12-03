const express = require("express");
const {
    login,
    logout,
    me,
    forgotPassword,
    resetPassword,
} = require("../controllers/auth.controller");
const { protect } = require("../middleware/auth");
const {
    loginLimiter,
    forgotPasswordLimiter,
    resetPasswordLimiter,
} = require("../middleware/rateLimiter");

const router = express.Router();

router.post("/login", loginLimiter, login);
router.post("/logout", logout);
router.get("/me", protect, me);
router.post("/forgot-password", forgotPasswordLimiter, forgotPassword);
router.post("/reset-password", resetPasswordLimiter, resetPassword);

module.exports = router;