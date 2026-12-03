const express = require("express");
const {
  getPublicExperiences,
  getAllExperiences,
  createExperience,
  updateExperience,
  deleteExperience,
} = require("../controllers/experience.controller");
const { protect } = require("../middleware/auth");

const router = express.Router();

// Public: শুধু Published তালিকা
router.get("/", getPublicExperiences);

// Admin: login ছাড়া চলবে না
router.get("/admin", protect, getAllExperiences);
router.post("/admin", protect, createExperience);
router.patch("/admin/:id", protect, updateExperience);
router.delete("/admin/:id", protect, deleteExperience);

module.exports = router;