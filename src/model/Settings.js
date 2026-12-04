const mongoose = require("mongoose");

const AVAILABILITY_VALUES = ["Available for Work", "Not Available", ""];
const THEME_VALUES = ["Light", "Dark", ""];
const ANIMATION_VALUES = ["Enabled", "Reduced", "Disabled", ""];

// পুরো website-এর settings একটাই document-এ থাকে (key: "main")
const settingsSchema = new mongoose.Schema(
    {
        key: {
            type: String,
            default: "main",
            unique: true,
        },

        profile: {
            fullName: { type: String, default: "" },
            title: { type: String, default: "" },
            profileImage: { type: String, default: "" },
            shortIntro: { type: String, default: "" },
            about: { type: String, default: "" },
            location: { type: String, default: "" },
            resumeUrl: { type: String, default: "" },
            availability: { type: String, enum: AVAILABILITY_VALUES, default: "" },
        },

        social: {
            github: { type: String, default: "" },
            linkedin: { type: String, default: "" },
            facebook: { type: String, default: "" },
            instagram: { type: String, default: "" },
        },

        contact: {
            email: { type: String, default: "" },
            phone: { type: String, default: "" },
            contactFormEnabled: { type: Boolean, default: true },
            emailNotifications: { type: Boolean, default: false },
        },

        appearance: {
            defaultTheme: { type: String, enum: THEME_VALUES, default: "" },
            primaryColor: { type: String, default: "" },
            secondaryColor: { type: String, default: "" },
            accentColor: { type: String, default: "" },
            animation: { type: String, enum: ANIMATION_VALUES, default: "" },
        },

        seo: {
            siteTitle: { type: String, default: "" },
            metaDescription: { type: String, default: "" },
            metaKeywords: { type: [String], default: [] },
            ogImage: { type: String, default: "" },
            favicon: { type: String, default: "" },
        },
    },
    {
        timestamps: true,
        versionKey: false,
    }
);

module.exports = mongoose.model("Settings", settingsSchema);