const express = require("express");
const mongoose = require("mongoose");
const { apiResponse } = require("../utils/apiResponse");
const router = express.Router();

router.use("/api/messages", require("./messageRoutes"));
router.use("/api/experiences", require("./experienceRoutes"));
router.use("/api/settings", require("./settingsRoutes"));
router.use("/api/projects", require("./projectRoutes"));
router.use("/api/skills", require("./skillRoutes"));

const dbStates = ["disconnected", "connected", "connecting", "disconnecting"];

router.get("/api/health", (req, res) => {
    const state = mongoose.connection.readyState;
    const database = dbStates[state] || "unknown";

    if (state !== 1) {
        return apiResponse(res, 503, "Server is running but the database is not connected.", { database });
    }

    return apiResponse(res, 200, "Server is running.", { database });
});

router.use("/api/auth", require("./authRoutes"));

module.exports = router;