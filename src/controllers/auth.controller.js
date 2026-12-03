const bcrypt = require("bcryptjs");
const Admin = require("../model/Admin");
const { ApiError } = require("../utils/ApiError");
const { apiResponse } = require("../utils/apiResponse");
const {
    generateToken,
    cookieOptions,
    COOKIE_NAME,
    generateResetToken,
    hashResetToken,
} = require("../utils/generateToken");
const { sendResetEmail } = require("../utils/sendEmail");
const {
    loginSchema,
    forgotPasswordSchema,
    resetPasswordSchema,
} = require("../validators/auth.validator");

const INVALID_MESSAGE = "Invalid email or password";
const RESET_MESSAGE = "If this email exists, a reset link will be sent.";
const INVALID_RESET_MESSAGE = "This reset link is invalid or has expired.";
const RESET_EXPIRY_MS = 15 * 60 * 1000;

// Email না মিললেও এই hash-এর সাথে compare হবে, যাতে সময় দেখে কেউ email আন্দাজ করতে না পারে।
const DUMMY_HASH = bcrypt.hashSync("dummy-password-for-timing", 12);

const clearCookieOptions = () => ({
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
});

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
    res.clearCookie(COOKIE_NAME, clearCookieOptions());

    return apiResponse(res, 200, "Logged out.");
};

exports.me = (req, res) => {
    // req.admin-এ password নেই, toJSON transform সেটা মুছে রেখেছে
    return apiResponse(res, 200, "Current admin.", { admin: req.admin });
};

exports.forgotPassword = async (req, res, next) => {
    try {
        const parsed = forgotPasswordSchema.safeParse(req.body);

        if (!parsed.success) {
            throw new ApiError(400, "Enter a valid email address.");
        }

        const admin = await Admin.findOne({ email: parsed.data.email });

        if (admin && admin.isActive) {
            const { token, hash } = generateResetToken();

            // database-এ শুধু hash ও মেয়াদ। আগের কোনো token থাকলে এটা সেটাকে বদলে দেয়
            await Admin.updateOne(
                { _id: admin._id },
                {
                    resetPasswordTokenHash: hash,
                    resetPasswordExpires: new Date(Date.now() + RESET_EXPIRY_MS),
                }
            );

            const clientUrl = process.env.CLIENT_URL || "http://localhost:5173";
            const link = `${clientUrl}/admin/reset-password?token=${token}`;

            // শুধু development-এ: Gmail ঠিক না থাকলেও test করা যায়। Production-এ কখনো না
            if (process.env.NODE_ENV !== "production") {
                console.log(`[RESET MAIL] ${link}`);
            }

            // await নেই: email পাঠাতে যত সময়ই লাগুক, উত্তর আগেই চলে যায়
            sendResetEmail(admin.email, admin.name, link).catch((error) => {
                console.error("Reset email failed:", error.message);
            });
        }

        // email থাকুক বা না থাকুক, উত্তর একই
        return apiResponse(res, 200, RESET_MESSAGE);
    } catch (error) {
        next(error);
    }
};

exports.resetPassword = async (req, res, next) => {
    try {
        const parsed = resetPasswordSchema.safeParse(req.body);

        if (!parsed.success) {
            throw new ApiError(400, parsed.error.issues[0]?.message || "Invalid request.");
        }

        const { token, password } = parsed.data;

        const filter = {
            resetPasswordTokenHash: hashResetToken(token),
            resetPasswordExpires: { $gt: new Date() },
            isActive: true,
        };

        // আগে সস্তা পরীক্ষা: token ঠিক না হলে ধীর bcrypt চালাই না
        if (!(await Admin.exists(filter))) {
            throw new ApiError(400, INVALID_RESET_MESSAGE);
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        // এক ধাক্কায় password বদল ও token মুছে ফেলা: একই link দুবার চললে দ্বিতীয়বার null পাই
        const updated = await Admin.findOneAndUpdate(filter, {
            password: hashedPassword,
            passwordChangedAt: new Date(),
            resetPasswordTokenHash: null,
            resetPasswordExpires: null,
        });

        if (!updated) {
            throw new ApiError(400, INVALID_RESET_MESSAGE);
        }

        res.clearCookie(COOKIE_NAME, clearCookieOptions());

        return apiResponse(res, 200, "Password updated. You can now log in.");
    } catch (error) {
        next(error);
    }
};