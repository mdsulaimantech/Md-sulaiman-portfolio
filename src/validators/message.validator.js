const { z } = require("zod");

exports.createMessageSchema = z.object({
    name: z
        .string()
        .trim()
        .min(2, "Name must be at least 2 characters.")
        .max(80, "Name must be 80 characters or less."),

    email: z
        .string()
        .trim()
        .toLowerCase()
        .max(254, "Email is too long.")
        .email("Enter a valid email address."),

    subject: z
        .string()
        .trim()
        .min(3, "Subject must be at least 3 characters.")
        .max(150, "Subject must be 150 characters or less."),

    message: z
        .string()
        .trim()
        .min(10, "Message must be at least 10 characters.")
        .max(3000, "Message must be 3000 characters or less."),
});

exports.listQuerySchema = z.object({
    search: z.string().trim().max(100).default(""),
    status: z.enum(["all", "read", "unread"]).default("all"),
    page: z.coerce.number().int().min(1).max(10000).default(1),
    limit: z.coerce.number().int().min(1).max(50).default(20),
});

// ঠিক ২৪টা hex অক্ষর। (mongoose.isValidObjectId ১২ অক্ষরের যেকোনো লেখাও মেনে নেয়, তাই নিজে লিখলাম)
exports.idSchema = z.string().regex(/^[a-fA-F0-9]{24}$/);

exports.readStatusSchema = z.object({
    isRead: z.boolean(),
});