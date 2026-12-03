import { BACKEND_NOT_CONNECTED_MESSAGE } from "./api";

const settingsService = () => {
  return {
    getProfileSettings: () => null,

    saveProfileSettings: async () => {
      throw new Error(BACKEND_NOT_CONNECTED_MESSAGE);
    },

    saveSocialSettings: async () => {
      throw new Error(BACKEND_NOT_CONNECTED_MESSAGE);
    },

    saveContactSettings: async () => {
      throw new Error(BACKEND_NOT_CONNECTED_MESSAGE);
    },

    saveAppearanceSettings: async () => {
      throw new Error(BACKEND_NOT_CONNECTED_MESSAGE);
    },

    saveSeoSettings: async () => {
      throw new Error(BACKEND_NOT_CONNECTED_MESSAGE);
    },

    saveAccountSettings: async () => {
      throw new Error(BACKEND_NOT_CONNECTED_MESSAGE);
    },
  };
};

export default settingsService;