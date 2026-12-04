const mongoose = require("mongoose");

const PROJECT_STATUSES = ["Published", "Draft"];

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Project title is required"],
      trim: true,
      minlength: [2, "Title must be at least 2 characters"],
      maxlength: [120, "Title cannot exceed 120 characters"],
    },

    category: {
      type: String,
      required: [true, "Category is required"],
      trim: true,
      maxlength: [80, "Category cannot exceed 80 characters"],
    },

    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
      maxlength: [1000, "Description cannot exceed 1000 characters"],
    },

    technologies: {
      type: [String],
      default: [],
    },

    features: {
      type: [String],
      default: [],
    },

    github: {
      type: String,
      trim: true,
      maxlength: [500, "GitHub link cannot exceed 500 characters"],
      default: "",
    },

    live: {
      type: String,
      trim: true,
      maxlength: [500, "Live link cannot exceed 500 characters"],
      default: "",
    },

    // Cloudinary URL বা পুরনো path (যেমন "orebi.svg")
    image: {
      type: String,
      trim: true,
      maxlength: [500, "Image link cannot exceed 500 characters"],
      default: "",
    },

    status: {
      type: String,
      enum: PROJECT_STATUSES,
      default: "Draft",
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

projectSchema.index({ status: 1, displayOrder: 1, createdAt: -1 });

module.exports = mongoose.model("Project", projectSchema);
