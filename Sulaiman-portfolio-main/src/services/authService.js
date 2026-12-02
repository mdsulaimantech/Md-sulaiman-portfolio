import { BACKEND_NOT_CONNECTED_MESSAGE } from "./api";

const authService = () => {
  return {
    requestPasswordReset: async () => {
      throw new Error(BACKEND_NOT_CONNECTED_MESSAGE);
    },

    resetPassword: async () => {
      throw new Error(BACKEND_NOT_CONNECTED_MESSAGE);
    },
  };
};

export default authService;