const jwt = require("jsonwebtoken");

const COOKIE_NAME = "token";

// Token-এ শুধু admin-এর id থাকে, email বা role না
exports.generateToken = (adminId) => {
    if (!process.env.JWT_SECRET) {
        throw new Error("JWT_SECRET is missing in .env");
    }

    return jwt.sign({ id: adminId }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN || "1d",
    });
};

// httpOnly: JavaScript cookie পড়তে পারে না (XSS থেকে সুরক্ষা)
exports.cookieOptions = () => ({
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 24 * 60 * 60 * 1000, // ১ দিন, JWT_EXPIRES_IN=1d-এর সাথে মিলিয়ে
});

exports.COOKIE_NAME = COOKIE_NAME;