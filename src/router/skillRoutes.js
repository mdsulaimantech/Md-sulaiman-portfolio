const express = require("express");
const {
  getPublicSkills,
  getAllSkills,
  createSkill,
  updateSkill,
  deleteSkill,
} = require("../controllers/skill.controller");
const { protect } = require("../middleware/auth");

const router = express.Router();

// Public
router.get("/", getPublicSkills);

// Admin: login ছাড়া চলবে না
router.get("/admin", protect, getAllSkills);
router.post("/admin", protect, createSkill);
router.patch("/admin/:id", protect, updateSkill);
router.delete("/admin/:id", protect, deleteSkill);

module.exports = router;
