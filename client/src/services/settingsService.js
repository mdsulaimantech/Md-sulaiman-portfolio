import apiRequest from "./api";

const saveSection = async (section, payload) => {
  const result = await apiRequest(`/settings/admin/${section}`, {
    method: "PATCH",
    body: JSON.stringify(payload),
  });

  return result?.data?.[section] ?? null;
};

const settingsService = () => {
  return {
    // Public: login ছাড়া, পাবলিক পাতার জন্য
    getPublicSettings: async () => {
      const result = await apiRequest("/settings/public");

      return result?.data?.settings ?? null;
    },

    // Admin: সব section ও admin email
    getAdminSettings: async () => {
      const result = await apiRequest("/settings/admin");

      return {
        settings: result?.data?.settings ?? null,
        account: result?.data?.account ?? null,
      };
    },

    updateProfile: (payload) => saveSection("profile", payload),
    updateSocial: (payload) => saveSection("social", payload),
    updateContact: (payload) => saveSection("contact", payload),
    updateAppearance: (payload) => saveSection("appearance", payload),
    updateSeo: (payload) => saveSection("seo", payload),

    updateAccount: async (payload) => {
      const result = await apiRequest("/settings/admin/account", {
        method: "PATCH",
        body: JSON.stringify(payload),
      });

      return result?.data?.account ?? null;
    },

    // এই browser সহ সব session বন্ধ
    logoutAll: async () => {
      await apiRequest("/settings/admin/logout-all", { method: "POST" });
    },
  };
};

export default settingsService;
