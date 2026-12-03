import apiRequest from "./api";

const authService = () => {
  return {
    login: async (email, password) => {
      const result = await apiRequest("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });

      return result?.data?.admin ?? null;
    },

    logout: async () => {
      await apiRequest("/auth/logout", { method: "POST" });
    },

    getCurrentAdmin: async () => {
      const result = await apiRequest("/auth/me");

      return result?.data?.admin ?? null;
    },

    requestPasswordReset: async (email) => {
      const result = await apiRequest("/auth/forgot-password", {
        method: "POST",
        body: JSON.stringify({ email }),
      });

      return result?.message ?? null;
    },

    resetPassword: async (token, password) => {
      const result = await apiRequest("/auth/reset-password", {
        method: "POST",
        body: JSON.stringify({ token, password }),
      });

      return result?.message ?? null;
    },
  };
};

export default authService;