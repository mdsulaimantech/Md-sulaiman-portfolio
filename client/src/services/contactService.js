import apiRequest from "./api";

const contactService = () => {
  return {
    sendMessage: async (payload) => {
      return apiRequest("/messages", {
        method: "POST",
        body: JSON.stringify(payload),
      });
    },
  };
};

export default contactService;