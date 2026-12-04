import apiRequest from "./api";

const projectService = () => {
  return {
    getAdminProjects: async () => {
      const result = await apiRequest("/projects/admin");

      return result?.data?.projects ?? [];
    },

    // Admin route-এ একটা project আলাদা করে নেই, তাই তালিকা থেকে খুঁজি
    getProject: async (id) => {
      const result = await apiRequest("/projects/admin");
      const projects = result?.data?.projects ?? [];

      return projects.find((project) => project.id === String(id)) ?? null;
    },

    addProject: async (payload) => {
      const result = await apiRequest("/projects/admin", {
        method: "POST",
        body: JSON.stringify(payload),
      });

      return result?.data?.project ?? null;
    },

    updateProject: async (id, payload) => {
      const result = await apiRequest(`/projects/admin/${encodeURIComponent(id)}`, {
        method: "PATCH",
        body: JSON.stringify(payload),
      });

      return result?.data?.project ?? null;
    },

    deleteProject: async (id) => {
      await apiRequest(`/projects/admin/${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
    },
  };
};

export default projectService;