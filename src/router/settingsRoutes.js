const express = require("express");
const {
    getPublicSettings,
    getAdminSettings,
    updateProfile,
    updateSocial,
    updateContact,
    updateAppearance,
    updateSeo,
    updateAccount,
    logoutAll,
} = require("../controllers/settings.controller");
const { protect } = require("../middleware/auth");
const { accountPasswordLimiter } = require("../middleware/rateLimiter");

const router = express.Router();

// Public: login ছাড়া
router.get("/public", getPublicSettings);

// Admin: login ছাড়া চলবে না
router.get("/admin", protect, getAdminSettings);
router.patch("/admin/profile", protect, updateProfile);
router.patch("/admin/social", protect, updateSocial);
router.patch("/admin/contact", protect, updateContact);
router.patch("/admin/appearance", protect, updateAppearance);
router.patch("/admin/seo", protect, updateSeo);

// বর্তমান password যাচাই হয়, তাই brute force-এর বিরুদ্ধে limiter আগে বসে
router.patch("/admin/account", accountPasswordLimiter, protect, updateAccount);

router.post("/admin/logout-all", protect, logoutAll);

module.exports = router;