const { rateLimit } = require("express-rate-limit");
const { apiResponse } = require("../utils/apiResponse");

const buildHandler = (message) => (req, res) => apiResponse(res, 429, message);

exports.generalLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 300,
    standardHeaders: true,
    legacyHeaders: false,
    handler: buildHandler("Too many requests. Please try again later."),
});

// শুধু ব্যর্থ চেষ্টা গোনা হয়: ১৫ মিনিটে ৫টা ভুল হলে আটকায়
exports.loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    skipSuccessfulRequests: true,
    standardHeaders: true,
    legacyHeaders: false,
    handler: buildHandler("Too many login attempts. Please try again in 15 minutes."),
});

exports.forgotPasswordLimiter = rateLimit({
    windowMs: 60 * 60 * 1000,
    limit: 5,
    standardHeaders: true,
    legacyHeaders: false,
    handler: buildHandler("Too many reset requests. Please try again in an hour."),
});

exports.resetPasswordLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: true,
    legacyHeaders: false,
    handler: buildHandler("Too many attempts. Please try again later."),
});

// Contact form spam: এক IP থেকে ঘণ্টায় ৫টা message
exports.messageLimiter = rateLimit({
    windowMs: 60 * 60 * 1000,
    limit: 5,
    standardHeaders: true,
    legacyHeaders: false,
    handler: buildHandler("You have sent too many messages. Please try again later."),
});

// Account পরিবর্তন: বর্তমান password ভুল হলে গোনা হয়, সফল হলে গোনা হয় না
exports.accountPasswordLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    skipSuccessfulRequests: true,
    standardHeaders: true,
    legacyHeaders: false,
    handler: buildHandler("Too many failed attempts. Please try again in 15 minutes."),
});