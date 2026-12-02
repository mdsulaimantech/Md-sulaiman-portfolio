const bcrypt = require("bcryptjs");
const Admin = require("../model/Admin");
const { ApiError } = require("../utils/ApiError");
const { apiResponse } = require("../utils/apiResponse");
const { generateToken, cookieOptions, COOKIE_NAME } = require("../utils/generateToken");
const { loginSchema } = require("../validators/auth.validator");

const INVALID_MESSAGE = "Invalid email or password";

// Email না মিললেও এই hash-এর সাথে compare হবে, যাতে সময় দেখে কেউ email আন্দাজ করতে না পারে।
// Start-এ একবার বানানো হয়, তাই কোনো hash হাতে লিখতে হয় না।
const DUMMY_HASH = bcrypt.hashSync("dummy-password-for-timing", 12);

exports.login = async (req, res, next) => {
    try {
        const parsed = loginSchema.safeParse(req.body);

        if (!parsed.success) {
            throw new ApiError(400, INVALID_MESSAGE);
        }

        const { email, password } = parsed.data;

        // password default-এ আসে না, তাই আলাদা করে চাইতে হয়
        const admin = await Admin.findOne({ email }).select("+password");

        const passwordMatches = await bcrypt.compare(password, admin ? admin.password : DUMMY_HASH);

        if (!admin || !passwordMatches || !admin.isActive) {
            throw new ApiError(401, INVALID_MESSAGE);
        }

        // save() না করে সরাসরি update: password বা অন্য ঘরে কোনো প্রভাব পড়ে না
        await Admin.updateOne({ _id: admin._id }, { lastLogin: new Date() });

        const token = generateToken(admin._id);
        res.cookie(COOKIE_NAME, token, cookieOptions());

        return apiResponse(res, 200, "Login successful.", { admin: admin.toJSON() });
    } catch (error) {
        next(error);
    }
};

exports.logout = (req, res) => {
    res.clearCookie(COOKIE_NAME, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
    });

    return apiResponse(res, 200, "Logged out.");
};

exports.me = (req, res) => {
    // req.admin-এ password নেই, toJSON transform সেটা মুছে রেখেছে
    return apiResponse(res, 200, "Current admin.", { admin: req.admin });
};