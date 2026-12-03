import apiRequest from "./api";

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

const experienceService = () => {
  return {
    getExperiences: async () => {
      const result = await apiRequest("/experiences/admin");

      return result?.data?.experiences ?? [];
    },

    addExperience: async (payload) => {
      const result = await apiRequest("/experiences/admin", {
        method: "POST",
        body: JSON.stringify(payload),
      });

      return result?.data?.experience ?? null;
    },

    updateExperience: async (id, payload) => {
      const result = await apiRequest(`/experiences/admin/${encodeURIComponent(id)}`, {
        method: "PATCH",
        body: JSON.stringify(payload),
      });

      return result?.data?.experience ?? null;
    },

    deleteExperience: async (id) => {
      await apiRequest(`/experiences/admin/${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
    },
  };
};

export default experienceService;