const express = require("express");
const {
    createMessage,
    getMessages,
    getMessage,
    setReadStatus,
    deleteMessage,
} = require("../controllers/message.controller");
const { protect } = require("../middleware/auth");
const { messageLimiter } = require("../middleware/rateLimiter");

const router = express.Router();

// Public: শুধু পাঠানো যায়
router.post("/", messageLimiter, createMessage);

// Admin: বাকি সব login ছাড়া চলে না
router.get("/", protect, getMessages);
router.get("/:id", protect, getMessage);
router.patch("/:id/read", protect, setReadStatus);
router.delete("/:id", protect, deleteMessage);

module.exports = router;