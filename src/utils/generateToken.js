const crypto = require("crypto");
const jwt = require("jsonwebtoken");

const COOKIE_NAME = "token";

// Token-এ admin-এর id ও ইস্যুর সময় (iat) থাকে। iat পরে password-বদলের সময়ের সাথে মেলানো হয়
exports.generateToken = (adminId) => {
    if (!process.env.JWT_SECRET) {
        throw new Error("JWT_SECRET is missing in .env");
    }

    return jwt.sign({ id: adminId }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN || "1d",
        algorithm: "HS256",
    });
};

exports.cookieOptions = () => ({
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 24 * 60 * 60 * 1000,
});

exports.COOKIE_NAME = COOKIE_NAME;

// একটা random token: এটাই email-এর link-এ যাবে, database-এ যাবে না
exports.generateResetToken = () => {
    const token = crypto.randomBytes(32).toString("hex"); // ৬৪ অক্ষর
    const hash = crypto.createHash("sha256").update(token).digest("hex");

    return { token, hash };
};

// Link থেকে আসা token-কে একই ভাবে hash করে database-এর সাথে মেলানো হয়
exports.hashResetToken = (token) => {
    return crypto.createHash("sha256").update(token).digest("hex");
};