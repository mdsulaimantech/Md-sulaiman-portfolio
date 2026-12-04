const mongoose = require("mongoose");

const SKILL_CATEGORIES = ["Frontend", "Backend", "Database", "Tools"];
const SKILL_STATUSES = ["Published", "Draft"];

const skillSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Skill name is required"],
      trim: true,
      minlength: [2, "Skill name must be at least 2 characters"],
      maxlength: [40, "Skill name cannot exceed 40 characters"],
    },

    category: {
      type: String,
      enum: SKILL_CATEGORIES,
      required: [true, "Category is required"],
    },

    // devicon বা upload করা ছবির URL। খালি হলে নামের প্রথম অক্ষর দেখানো হবে
    iconUrl: {
      type: String,
      trim: true,
      maxlength: [500, "Icon link cannot exceed 500 characters"],
      default: "",
    },

    status: {
      type: String,
      enum: SKILL_STATUSES,
      default: "Published",
    },

    displayOrder: {
      type: Number,
      min: [0, "Display order must be 0 or more"],
      default: 0,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

// একই নামের skill দুবার থাকতে পারবে না (বড়-ছোট হাতের পার্থক্য ছাড়া)
skillSchema.index(
  { name: 1 },
  { unique: true, collation: { locale: "en", strength: 2 } },
);
skillSchema.index({ status: 1, category: 1, displayOrder: 1 });

module.exports = mongoose.model("Skill", skillSchema);
