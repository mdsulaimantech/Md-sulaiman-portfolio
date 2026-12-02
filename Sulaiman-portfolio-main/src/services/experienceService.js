export const EXPERIENCE_TYPES = ["Professional", "Internship", "Learning"];

export const EMPLOYMENT_TYPES = [
  "Full-time",
  "Part-time",
  "Contract",
  "Freelance",
  "Internship",
  "Self-learning",
];

export const EXPERIENCE_STATUSES = ["Published", "Draft"];

const STORAGE_KEY = "experiences";

const readAll = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : [];

    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const writeAll = (items) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    throw new Error("Could not save to this browser. Storage may be full or blocked.");
  }
};

const experienceService = () => {
  return {
    getExperiences: () => readAll(),

    getExperience: (id) => readAll().find((item) => item.id === String(id)),

    addExperience: (data) => {
      const updated = [...readAll(), { ...data, id: String(Date.now()) }];

      writeAll(updated);
      return updated;
    },

    updateExperience: (id, data) => {
      const updated = readAll().map((item) =>
        item.id === String(id) ? { ...data, id: item.id } : item
      );

      writeAll(updated);
      return updated;
    },

    deleteExperience: (id) => {
      const updated = readAll().filter((item) => item.id !== String(id));

      writeAll(updated);
      return updated;
    },
  };
};

export default experienceService;