const { z } = require("zod");

// bcrypt শুধু প্রথম ৭২ বাইট ধরে, তাই এর বেশি হলে আটকাই
const passwordSchema = z
    .string()
    .min(8, "Password must be at least 8 characters.")
    .refine(
        (value) => Buffer.byteLength(value, "utf8") <= 72,
        "Password is too long (maximum 72 bytes)."
    )
    .refine(
        (value) => /[a-z]/.test(value) && /[A-Z]/.test(value) && /\d/.test(value),
        "Password needs an uppercase letter, a lowercase letter and a number."
    );

exports.passwordSchema = passwordSchema;

exports.loginSchema = z.object({
    email: z
        .string()
        .trim()
        .toLowerCase()
        .email("Invalid email or password"),

    password: z
        .string()
        .min(1, "Invalid email or password"),
});

exports.forgotPasswordSchema = z.object({
    email: z
        .string()
        .trim()
        .toLowerCase()
        .email("Enter a valid email address."),
});

exports.resetPasswordSchema = z.object({
    token: z
        .string()
        .regex(/^[a-f0-9]{64}$/, "This reset link is invalid or has expired."),

    password: passwordSchema,
});