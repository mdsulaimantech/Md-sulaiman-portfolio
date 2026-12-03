import apiRequest from "./api";

const buildQuery = (params = {}) => {
  const query = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      query.set(key, String(value));
    }
  });

  const text = query.toString();

  return text ? `?${text}` : "";
};

const messageService = () => {
  return {
    getMessages: async (params) => {
      const result = await apiRequest(`/messages${buildQuery(params)}`);

      return result?.data ?? null;
    },

    getMessage: async (id) => {
      const result = await apiRequest(`/messages/${encodeURIComponent(id)}`);

      return result?.data?.message ?? null;
    },

    setReadStatus: async (id, isRead) => {
      const result = await apiRequest(
        `/messages/${encodeURIComponent(id)}/read`,
        {
          method: "PATCH",
          body: JSON.stringify({ isRead }),
        },
      );

      return result?.data?.message ?? null;
    },

    deleteMessage: async (id) => {
      await apiRequest(`/messages/${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
    },
  };
};

export default messageService;
