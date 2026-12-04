const express = require("express");
const {
  getPublicProjects,
  getPublicProject,
  getAllProjects,
  createProject,
  updateProject,
  deleteProject,
} = require("../controllers/project.controller");
const { protect } = require("../middleware/auth");

const router = express.Router();

// Public
router.get("/", getPublicProjects);

// Admin: এটা অবশ্যই /:id-এর আগে থাকবে, নইলে "admin" কে id ধরা হবে
router.get("/admin", protect, getAllProjects);
router.post("/admin", protect, createProject);
router.patch("/admin/:id", protect, updateProject);
router.delete("/admin/:id", protect, deleteProject);

// Public: একটা project (Draft হলে 404)
router.get("/:id", getPublicProject);

module.exports = router;
