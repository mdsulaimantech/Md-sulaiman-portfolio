const { z } = require("zod");

const PROJECT_STATUSES = ["Published", "Draft"];

const HTTP_LINK = /^https?:\/\/\S+$/;
// ফাইলের নাম বা path, যেমন "orebi.svg" বা "images/orebi.png"
const IMAGE_FILE = /^[A-Za-z0-9_\-./]+$/;

const idSchema = z.string().regex(/^[a-fA-F0-9]{24}$/, "Invalid project id.");

const optionalLink = (max) =>
  z
    .string()
    .trim()
    .max(max, `Link must be ${max} characters or less.`)
    .refine(
      (value) => value === "" || HTTP_LINK.test(value),
      "Link must start with http:// or https://",
    )
    .default("");

const imageField = z
  .string()
  .trim()
  .max(500, "Image link is too long.")
  .refine(
    (value) => value === "" || HTTP_LINK.test(value) || IMAGE_FILE.test(value),
    "Image must be a web link or a file name.",
  )
  .default("");

const textList = (itemMax, maxItems, itemLabel) =>
  z
    .array(
      z
        .string()
        .trim()
        .min(1, `${itemLabel} cannot be empty.`)
        .max(itemMax, `${itemLabel} must be ${itemMax} characters or less.`),
    )
    .max(maxItems, `You can add up to ${maxItems} items.`)
    .default([]);

const projectSchema = z.object({
  title: z
    .string()
    .trim()
    .min(2, "Title must be at least 2 characters.")
    .max(120, "Title must be 120 characters or less."),

  category: z
    .string()
    .trim()
    .min(2, "Category is required.")
    .max(80, "Category must be 80 characters or less."),

  description: z
    .string()
    .trim()
    .min(1, "Description is required.")
    .max(1000, "Description must be 1000 characters or less."),

  technologies: textList(40, 30, "Technology"),

  features: textList(200, 15, "Feature"),

  github: optionalLink(500),

  live: optionalLink(500),

  image: imageField,

  status: z
    .enum(PROJECT_STATUSES, {
      errorMap: () => ({ message: "Choose a valid status." }),
    })
    .default("Draft"),

  displayOrder: z.coerce
    .number()
    .int("Display order must be a whole number.")
    .min(0, "Display order must be 0 or more.")
    .max(9999, "Display order is too large.")
    .default(0),
});

module.exports = {
  projectSchema,
  idSchema,
  PROJECT_STATUSES,
};
