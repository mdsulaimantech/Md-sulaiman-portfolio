const bcrypt = require("bcryptjs");
const Admin = require("../model/Admin");
const Settings = require("../model/Settings");
const { ApiError } = require("../utils/ApiError");
const { apiResponse } = require("../utils/apiResponse");
const { generateToken, cookieOptions, COOKIE_NAME } = require("../utils/generateToken");
const { getSettings, SETTINGS_KEY } = require("../utils/settingsStore");
const {
    profileSchema,
    socialSchema,
    contactSchema,
    appearanceSchema,
    seoSchema,
    accountSchema,
} = require("../validators/settings.validator");

const clearCookieOptions = () => ({
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
});

// Public-এ যাবে শুধু দর্শকের দেখার মতো তথ্য। Admin email ও password কখনো না
const toPublic = (settings) => ({
    profile: settings.profile,
    social: settings.social,
    contact: {
        email: settings.contact.email,
        phone: settings.contact.phone,
        contactFormEnabled: settings.contact.contactFormEnabled,
    },
    appearance: settings.appearance,
    seo: settings.seo,
});

// Public: login লাগবে না
exports.getPublicSettings = async (req, res, next) => {
    try {
        const settings = await getSettings();

        return apiResponse(res, 200, "Settings.", { settings: toPublic(settings) });
    } catch (error) {
        next(error);
    }
};

// Admin: সব section, সাথে admin email (Account form-এর জন্য)
exports.getAdminSettings = async (req, res, next) => {
    try {
        const settings = await getSettings();

        return apiResponse(res, 200, "Settings.", {
            settings,
            account: { email: req.admin.email },
        });
    } catch (error) {
        next(error);
    }
};

// একটা section পুরোটা বদলায়। Frontend সবসময় পুরো section পাঠায়
const createSectionUpdater = (section, schema, label) => async (req, res, next) => {
    try {
        const parsed = schema.safeParse(req.body);

        if (!parsed.success) {
            throw new ApiError(400, parsed.error.issues[0]?.message || "Invalid data.");
        }

        const updated = await Settings.findOneAndUpdate(
            { key: SETTINGS_KEY },
            { $set: { [section]: parsed.data } },
            {
                upsert: true,
                returnDocument: "after",
                runValidators: true,
                setDefaultsOnInsert: true,
            }
        ).lean();

        return apiResponse(res, 200, `${label} saved.`, { [section]: updated[section] });
    } catch (error) {
        next(error);
    }
};

exports.updateProfile = createSectionUpdater("profile", profileSchema, "Profile settings");
exports.updateSocial = createSectionUpdater("social", socialSchema, "Social links");
exports.updateContact = createSectionUpdater("contact", contactSchema, "Contact settings");
exports.updateAppearance = createSectionUpdater("appearance", appearanceSchema, "Appearance settings");
exports.updateSeo = createSectionUpdater("seo", seoSchema, "SEO settings");

// Account: email ও password বদল। বর্তমান password লাগবে
exports.updateAccount = async (req, res, next) => {
    try {
        const parsed = accountSchema.safeParse(req.body);

        if (!parsed.success) {
            throw new ApiError(400, parsed.error.issues[0]?.message || "Invalid data.");
        }

        const { email, currentPassword, newPassword } = parsed.data;

        // password default-এ আসে না, তাই আলাদা করে চাইতে হয়
        const admin = await Admin.findById(req.admin._id).select("+password");

        if (!admin) {
            throw new ApiError(401, "Not logged in");
        }

        const currentMatches = await bcrypt.compare(currentPassword, admin.password);

        if (!currentMatches) {
            throw new ApiError(400, "Current password is incorrect.");
        }

        if (newPassword === currentPassword) {
            throw new ApiError(400, "New password must be different from the current password.");
        }

        if (email !== admin.email) {
            const taken = await Admin.exists({ email, _id: { $ne: admin._id } });

            if (taken) {
                throw new ApiError(409, "This email is already used by another admin.");
            }
        }

        const hashedPassword = await bcrypt.hash(newPassword, 12);
        const now = new Date();

        // আগের সব session বাতিল: passwordChangedAt ও sessionsValidAfter দুটোই এখন
        await Admin.updateOne(
            { _id: admin._id },
            {
                email,
                password: hashedPassword,
                passwordChangedAt: now,
                sessionsValidAfter: now,
            }
        );

        // এই browser-এর জন্য নতুন cookie: এখানে login থাকবে, অন্য সব session বন্ধ
        res.cookie(COOKIE_NAME, generateToken(admin._id), cookieOptions());

        return apiResponse(res, 200, "Account updated.", { account: { email } });
    } catch (error) {
        next(error);
    }
};

// "সব device থেকে logout": এই browser-সহ সব session বন্ধ
exports.logoutAll = async (req, res, next) => {
    try {
        await Admin.updateOne({ _id: req.admin._id }, { sessionsValidAfter: new Date() });

        res.clearCookie(COOKIE_NAME, clearCookieOptions());

        return apiResponse(res, 200, "All sessions have been logged out.");
    } catch (error) {
        next(error);
    }
};