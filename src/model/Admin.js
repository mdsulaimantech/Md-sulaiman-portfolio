const mongoose = require("mongoose");

const adminSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Name is required"],
            trim: true,
            minlength: [3, "Name must be at least 3 characters"],
            maxlength: [50, "Name cannot exceed 50 characters"],
        },

        email: {
            type: String,
            required: [true, "Email is required"],
            unique: true,
            lowercase: true,
            trim: true,
            match: [/^\S+@\S+\.\S+$/, "Please provide a valid email"],
        },

        // Stores the bcrypt hash, never the real password
        password: {
            type: String,
            required: [true, "Password is required"],
            select: false,
        },

        role: {
            type: String,
            enum: ["admin"],
            default: "admin",
        },

        isActive: {
            type: Boolean,
            default: true,
        },

        lastLogin: {
            type: Date,
            default: null,
        },

        // Password বদলালে এর আগে ইস্যু করা সব login বাতিল হয়
        passwordChangedAt: {
            type: Date,
            default: null,
        },

        // "সব device থেকে logout" ও password বদলের পর এর আগের সব login বাতিল
        sessionsValidAfter: {
            type: Date,
            default: null,
        },

        // Used by the password reset link
        resetPasswordTokenHash: {
            type: String,
            default: null,
            select: false,
        },

        resetPasswordExpires: {
            type: Date,
            default: null,
            select: false,
        },
    },
    {
        timestamps: true,
        versionKey: false,
        toJSON: {
            transform: (doc, ret) => {
                delete ret.password;
                delete ret.passwordChangedAt;
                delete ret.sessionsValidAfter;
                delete ret.resetPasswordTokenHash;
                delete ret.resetPasswordExpires;
                return ret;
            },
        },
    }
);

module.exports = mongoose.model("Admin", adminSchema);