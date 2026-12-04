const jwt = require("jsonwebtoken");
const Admin = require("../model/Admin");
const { ApiError } = require("../utils/ApiError");
const { COOKIE_NAME } = require("../utils/generateToken");

// আসল তালা: প্রতিটা সুরক্ষিত route-এর আগে বসে
exports.protect = async (req, res, next) => {
    try {
        const token = req.cookies?.[COOKIE_NAME];

        if (!token) {
            throw new ApiError(401, "Not logged in");
        }

        let decoded;
        try {
            decoded = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ["HS256"] });
        } catch {
            throw new ApiError(401, "Session expired or invalid. Please log in again.");
        }

        // প্রতি request-এ database থেকে আনি, তাই isActive: false হলে সাথে সাথে বন্ধ হয়
        const admin = await Admin.findById(decoded.id);

        if (!admin || !admin.isActive) {
            throw new ApiError(401, "Not logged in");
        }

        // Password বদলের (reset flow সহ) আগে ইস্যু করা token আর চলবে না
        if (
            admin.passwordChangedAt &&
            decoded.iat < Math.floor(admin.passwordChangedAt.getTime() / 1000)
        ) {
            throw new ApiError(401, "Password was changed. Please log in again.");
        }

        // "সব device থেকে logout" বা account পরিবর্তনের আগের token বাতিল
        if (
            admin.sessionsValidAfter &&
            decoded.iat < Math.floor(admin.sessionsValidAfter.getTime() / 1000)
        ) {
            throw new ApiError(401, "Session has ended. Please log in again.");
        }

        req.admin = admin;
        next();
    } catch (error) {
        next(error);
    }
};