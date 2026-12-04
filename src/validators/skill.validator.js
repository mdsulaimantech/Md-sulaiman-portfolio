const { z } = require("zod");

const SKILL_CATEGORIES = ["Frontend", "Backend", "Database", "Tools"];
const SKILL_STATUSES = ["Published", "Draft"];

const HTTP_LINK = /^https?:\/\/\S+$/;

const idSchema = z.string().regex(/^[a-fA-F0-9]{24}$/, "Invalid skill id.");

const skillSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Skill name must be at least 2 characters.")
    .max(40, "Skill name must be 40 characters or less."),

  category: z.enum(SKILL_CATEGORIES, {
    errorMap: () => ({ message: "Choose a valid category." }),
  }),

  iconUrl: z
    .string()
    .trim()
    .max(500, "Icon link is too long.")
    .refine(
      (value) => value === "" || HTTP_LINK.test(value),
      "Icon must start with http:// or https://",
    )
    .default(""),

  status: z
    .enum(SKILL_STATUSES, {
      errorMap: () => ({ message: "Choose a valid status." }),
    })
    .default("Published"),

  displayOrder: z.coerce
    .number()
    .int("Display order must be a whole number.")
    .min(0, "Display order must be 0 or more.")
    .max(9999, "Display order is too large.")
    .default(0),
});

module.exports = {
  skillSchema,
  idSchema,
  SKILL_CATEGORIES,
  SKILL_STATUSES,
};
