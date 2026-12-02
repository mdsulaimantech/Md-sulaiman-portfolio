const { rateLimit } = require("express-rate-limit");
const { apiResponse } = require("../utils/apiResponse");

exports.generalLimiter = rateLimit({
  windowMs: 1 * 60 * 1000,
  limit: 300,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res) => {
    return apiResponse(res, 429, "Too many requests. Please try again later.");
  },
});

// Login-এর জন্য কড়া সীমা: শুধু ভুল চেষ্টা গোনা হয়
exports.loginLimiter = rateLimit({
  windowMs: 1 * 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  skipSuccessfulRequests: true,
  handler: (req, res) => {
    return apiResponse(
      res,
      429,
      "Too many login attempts. Please try again in 15 minutes.",
    );
  },
});
