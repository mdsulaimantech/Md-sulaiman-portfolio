const { z } = require("zod");

const EXPERIENCE_TYPES = ["Professional", "Internship", "Learning"];
const EMPLOYMENT_TYPES = [
  "Full-time",
  "Part-time",
  "Contract",
  "Freelance",
  "Internship",
  "Self-learning",
];
const EXPERIENCE_STATUSES = ["Published", "Draft"];

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

// "2026-02-31" এর মতো ভুল তারিখ ধরার জন্য: বানিয়ে আবার লিখে মিলিয়ে দেখি
const isRealDate = (value) => {
  if (!DATE_PATTERN.test(value)) return false;

  const date = new Date(`${value}T00:00:00.000Z`);

  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
};

const idSchema = z.string().regex(/^[a-fA-F0-9]{24}$/, "Invalid experience id.");

const experienceSchema = z
  .object({
    type: z
      .string()
      .trim()
      .refine((value) => EXPERIENCE_TYPES.includes(value), "Choose a valid experience type."),

    title: z
      .string()
      .trim()
      .min(2, "Job title must be at least 2 characters.")
      .max(120, "Job title must be 120 characters or less."),

    company: z
      .string()
      .trim()
      .min(2, "Company must be at least 2 characters.")
      .max(120, "Company must be 120 characters or less."),

    employmentType: z
      .string()
      .trim()
      .refine(
        (value) => value === "" || EMPLOYMENT_TYPES.includes(value),
        "Choose a valid employment type."
      )
      .default(""),

    location: z
      .string()
      .trim()
      .max(120, "Location must be 120 characters or less.")
      .default(""),

    startDate: z
      .string()
      .trim()
      .refine(isRealDate, "Start date is not valid."),

    endDate: z.string().trim().default(""),

    isCurrent: z.boolean(),

    description: z
      .string()
      .trim()
      .max(1000, "Description must be 1000 characters or less.")
      .default(""),

    responsibilities: z
      .array(z.string().trim().min(1).max(300, "Each responsibility must be 300 characters or less."))
      .max(20, "You can add up to 20 responsibilities.")
      .default([]),

    technologies: z
      .array(z.string().trim().min(1).max(40, "Each technology must be 40 characters or less."))
      .max(30, "You can add up to 30 technologies.")
      .default([]),

    displayOrder: z.coerce
      .number()
      .int("Display order must be a whole number.")
      .min(0, "Display order must be 0 or more.")
      .max(9999, "Display order is too large."),

    status: z
      .string()
      .trim()
      .refine((value) => EXPERIENCE_STATUSES.includes(value), "Choose a valid status."),
  })
  .superRefine((data, ctx) => {
    if (data.isCurrent) {
      if (data.endDate) {
        ctx.addIssue({
          code: "custom",
          path: ["endDate"],
          message: "Clear the end date when currently working here.",
        });
      }
      return;
    }

    if (!data.endDate) {
      ctx.addIssue({
        code: "custom",
        path: ["endDate"],
        message: "End date is required unless currently working here.",
      });
      return;
    }

    if (!isRealDate(data.endDate)) {
      ctx.addIssue({
        code: "custom",
        path: ["endDate"],
        message: "End date is not valid.",
      });
      return;
    }

    if (isRealDate(data.startDate) && data.endDate < data.startDate) {
      ctx.addIssue({
        code: "custom",
        path: ["endDate"],
        message: "End date cannot be before start date.",
      });
    }
  });

// Form থেকে আসা তারিখ (YYYY-MM-DD) কে database-এর Date-এ বদলানো।
// UTC midnight-এ রাখা হয়, যাতে Dhaka সময়ে তারিখ এক দিন সরে না যায়।
const toDbFields = (data) => ({
  ...data,
  startDate: new Date(`${data.startDate}T00:00:00.000Z`),
  endDate: data.isCurrent ? null : new Date(`${data.endDate}T00:00:00.000Z`),
});

// Database থেকে পাওয়া document কে frontend-এর আকারে বদলানো
const toDto = (doc) => ({
  id: String(doc._id),
  type: doc.type,
  title: doc.title,
  company: doc.company,
  employmentType: doc.employmentType || "",
  location: doc.location || "",
  startDate: doc.startDate.toISOString().slice(0, 10),
  endDate: doc.endDate ? doc.endDate.toISOString().slice(0, 10) : "",
  isCurrent: Boolean(doc.isCurrent),
  description: doc.description || "",
  responsibilities: doc.responsibilities || [],
  technologies: doc.technologies || [],
  displayOrder: doc.displayOrder ?? 0,
  status: doc.status,
});

module.exports = {
  EXPERIENCE_TYPES,
  EMPLOYMENT_TYPES,
  EXPERIENCE_STATUSES,
  idSchema,
  experienceSchema,
  toDbFields,
  toDto,
};