const Message = require("../model/Message");
const { ApiError } = require("../utils/ApiError");
const { apiResponse } = require("../utils/apiResponse");
const { getSettings } = require("../utils/settingsStore");
const {
    createMessageSchema,
    listQuerySchema,
    idSchema,
    readStatusSchema,
} = require("../validators/message.validator");

const SUCCESS_MESSAGE = "Thank you! Your message has been sent.";

// user-এর লেখা regex-এ বসানোর আগে বিশেষ চিহ্ন নিরাপদ করা
const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const parseId = (value) => {
    const parsed = idSchema.safeParse(value);

    if (!parsed.success) {
        throw new ApiError(400, "Invalid message id.");
    }

    return parsed.data;
};

// Public: যে কেউ message পাঠাতে পারে
// Public: যে কেউ message পাঠাতে পারে, Admin বন্ধ না রাখলে
exports.createMessage = async (req, res, next) => {
    try {
        // Honeypot: মানুষ এই লুকানো ঘর দেখতেই পায় না, বট ভরে ফেলে।
        // বটকে "সফল" বলি কিন্তু কিছু save করি না
        if (typeof req.body?.website === "string" && req.body.website.trim() !== "") {
            return apiResponse(res, 201, SUCCESS_MESSAGE);
        }

        // Admin Contact form বন্ধ রাখলে database-এও কিছু save হবে না
        const settings = await getSettings();

        if (!settings.contact.contactFormEnabled) {
            throw new ApiError(403, "Messages are not being accepted right now.");
        }

        const parsed = createMessageSchema.safeParse(req.body);

        if (!parsed.success) {
            throw new ApiError(400, parsed.error.issues[0]?.message || "Invalid message.");
        }

        await Message.create(parsed.data);

        return apiResponse(res, 201, SUCCESS_MESSAGE);
    } catch (error) {
        next(error);
    }
};
// Admin: তালিকা, search, filter, count
exports.getMessages = async (req, res, next) => {
    try {
        const parsed = listQuerySchema.safeParse(req.query);

        if (!parsed.success) {
            throw new ApiError(400, "Invalid search or filter.");
        }

        const { search, status, page, limit } = parsed.data;

        const filter = {};

        if (status === "read") filter.isRead = true;
        if (status === "unread") filter.isRead = false;

        if (search) {
            const pattern = new RegExp(escapeRegex(search), "i");

            filter.$or = [{ name: pattern }, { email: pattern }, { subject: pattern }];
        }

        const [messages, total, totalAll, totalRead] = await Promise.all([
            Message.find(filter)
                .select("name email subject isRead createdAt")
                .sort({ createdAt: -1 })
                .skip((page - 1) * limit)
                .limit(limit)
                .lean(),
            Message.countDocuments(filter),
            Message.countDocuments(),
            Message.countDocuments({ isRead: true }),
        ]);

        return apiResponse(res, 200, "Messages.", {
            messages,
            pagination: {
                page,
                limit,
                total,
                totalPages: Math.max(1, Math.ceil(total / limit)),
            },
            // search ও filter-এর ওপর নির্ভর করে না, সবসময় পুরো হিসাব
            counts: {
                total: totalAll,
                read: totalRead,
                unread: totalAll - totalRead,
            },
        });
    } catch (error) {
        next(error);
    }
};

// Admin: একটা message-এর পুরো লেখা
exports.getMessage = async (req, res, next) => {
    try {
        const message = await Message.findById(parseId(req.params.id)).lean();

        if (!message) {
            throw new ApiError(404, "Message not found.");
        }

        return apiResponse(res, 200, "Message details.", { message });
    } catch (error) {
        next(error);
    }
};

// Admin: Read / Unread বদল
exports.setReadStatus = async (req, res, next) => {
    try {
        const id = parseId(req.params.id);
        const parsed = readStatusSchema.safeParse(req.body);

        if (!parsed.success) {
            throw new ApiError(400, "isRead must be true or false.");
        }

        const message = await Message.findByIdAndUpdate(
            id,
            { isRead: parsed.data.isRead },
            { returnDocument: "after" }
        ).lean();

        if (!message) {
            throw new ApiError(404, "Message not found.");
        }

        return apiResponse(res, 200, "Message updated.", { message });
    } catch (error) {
        next(error);
    }
};

// Admin: মোছা
exports.deleteMessage = async (req, res, next) => {
    try {
        const message = await Message.findByIdAndDelete(parseId(req.params.id));

        if (!message) {
            throw new ApiError(404, "Message not found.");
        }

        return apiResponse(res, 200, "Message deleted.");
    } catch (error) {
        next(error);
    }
};