const { z } = require("zod");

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