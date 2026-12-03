const mongoose = require("mongoose");
const {
  EXPERIENCE_TYPES,
  EMPLOYMENT_TYPES,
  EXPERIENCE_STATUSES,
} = require("../validators/experience.validator");

const experienceSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: EXPERIENCE_TYPES,
      required: [true, "Experience type is required"],
    },

    title: {
      type: String,
      required: [true, "Job title is required"],
      trim: true,
      maxlength: [120, "Job title cannot exceed 120 characters"],
    },

    company: {
      type: String,
      required: [true, "Company is required"],
      trim: true,
      maxlength: [120, "Company cannot exceed 120 characters"],
    },

    employmentType: {
      type: String,
      enum: [...EMPLOYMENT_TYPES, ""],
      default: "",
    },

    location: {
      type: String,
      trim: true,
      maxlength: [120, "Location cannot exceed 120 characters"],
      default: "",
    },

    startDate: {
      type: Date,
      required: [true, "Start date is required"],
    },

    endDate: {
      type: Date,
      default: null,
    },

    isCurrent: {
      type: Boolean,
      default: false,
    },

    description: {
      type: String,
      trim: true,
      maxlength: [1000, "Description cannot exceed 1000 characters"],
      default: "",
    },

    responsibilities: {
      type: [String],
      default: [],
    },

    technologies: {
      type: [String],
      default: [],
    },

    displayOrder: {
      type: Number,
      min: [0, "Display order must be 0 or more"],
      default: 0,
    },

    status: {
      type: String,
      enum: EXPERIENCE_STATUSES,
      default: "Draft",
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

experienceSchema.index({ startDate: -1, displayOrder: 1 });
experienceSchema.index({ status: 1, startDate: -1 });

module.exports = mongoose.model("Experience", experienceSchema);