const { z } = require("zod");
const { passwordSchema } = require("./auth.validator");

const AVAILABILITY_OPTIONS = ["Available for Work", "Not Available"];
const THEME_OPTIONS = ["Light", "Dark"];
const ANIMATION_OPTIONS = ["Enabled", "Reduced", "Disabled"];

const HEX_PATTERN = /^#[0-9A-Fa-f]{6}$/;
const HTTP_PATTERN = /^https?:\/\/\S+$/;
const HTTPS_PATTERN = /^https:\/\/\S+$/;
const FAVICON_PATTERN = /^(\/[^/\s]\S*|https?:\/\/\S+)$/;
const PHONE_PATTERN = /^[0-9+\-()\s]+$/;

// ফাঁকা হতে পারে এমন http(s) link
const optionalHttpUrl = (max = 500) =>
    z
        .string()
        .trim()
        .max(max, "Link is too long.")
        .refine((value) => value === "" || HTTP_PATTERN.test(value), "Link must start with http:// or https://")
        .default("");

const optionalHexColor = z
    .string()
    .trim()
    .refine((value) => value === "" || HEX_PATTERN.test(value), "Use a hex color like #7C3AED")
    .default("");

// ফাঁকা মান (যেমন "কোনোটাই নয়") গ্রহণযোগ্য
const optionalEnum = (values, message) =>
    z
        .enum([...values, ""], { errorMap: () => ({ message }) })
        .default("");

const profileSchema = z.object({
    fullName: z
        .string()
        .trim()
        .min(2, "Full name must be at least 2 characters.")
        .max(80, "Full name must be 80 characters or less."),

    title: z
        .string()
        .trim()
        .min(2, "Professional title must be at least 2 characters.")
        .max(120, "Professional title must be 120 characters or less."),

    profileImage: optionalHttpUrl(),

    shortIntro: z
        .string()
        .trim()
        .min(1, "Short introduction is required.")
        .max(200, "Short introduction must be 200 characters or less."),

    about: z
        .string()
        .trim()
        .max(5000, "About must be 5000 characters or less.")
        .default(""),

    location: z
        .string()
        .trim()
        .max(120, "Location must be 120 characters or less.")
        .default(""),

    resumeUrl: optionalHttpUrl(),

    availability: z.enum(AVAILABILITY_OPTIONS, {
        errorMap: () => ({ message: "Choose a valid availability." }),
    }),
});

const socialSchema = z.object({
    github: optionalHttpUrl(300),
    linkedin: optionalHttpUrl(300),
    facebook: optionalHttpUrl(300),
    instagram: optionalHttpUrl(300),
});

const contactSchema = z.object({
    email: z
        .string()
        .trim()
        .max(254, "Email is too long.")
        .email("Enter a valid email address."),

    phone: z
        .string()
        .trim()
        .max(30, "Phone number is too long.")
        .refine((value) => {
            if (value === "") return true;
            if (!PHONE_PATTERN.test(value)) return false;

            const digits = value.replace(/\D/g, "").length;
            return digits >= 7 && digits <= 15;
        }, "Phone must have 7 to 15 digits and contain only digits, spaces, + - ( )")
        .default(""),

    contactFormEnabled: z.boolean(),
    emailNotifications: z.boolean(),
});

const appearanceSchema = z.object({
    defaultTheme: optionalEnum(THEME_OPTIONS, "Choose a valid theme."),
    primaryColor: optionalHexColor,
    secondaryColor: optionalHexColor,
    accentColor: optionalHexColor,
    animation: optionalEnum(ANIMATION_OPTIONS, "Choose a valid animation option."),
});

const seoSchema = z.object({
    siteTitle: z
        .string()
        .trim()
        .min(1, "Website title is required.")
        .max(60, "Website title should be 60 characters or less."),

    metaDescription: z
        .string()
        .trim()
        .max(300, "Meta description must be 300 characters or less.")
        .default(""),

    metaKeywords: z
        .array(
            z
                .string()
                .trim()
                .min(1)
                .max(40, "Each keyword must be 40 characters or less.")
        )
        .max(20, "You can add up to 20 keywords.")
        .default([]),

    ogImage: z
        .string()
        .trim()
        .max(500, "Image link is too long.")
        .refine((value) => value === "" || HTTPS_PATTERN.test(value), "Open Graph image must start with https://")
        .default(""),

    favicon: z
        .string()
        .trim()
        .max(500, "Favicon link is too long.")
        .refine(
            (value) => value === "" || FAVICON_PATTERN.test(value),
            "Favicon must be a path like /favicon.svg or a full http(s) link"
        )
        .default(""),
});

const accountSchema = z.object({
    email: z
        .string()
        .trim()
        .toLowerCase()
        .max(254, "Email is too long.")
        .email("Enter a valid email address."),

    currentPassword: z.string().min(1, "Current password is required."),

    newPassword: passwordSchema,
});

module.exports = {
    profileSchema,
    socialSchema,
    contactSchema,
    appearanceSchema,
    seoSchema,
    accountSchema,
};