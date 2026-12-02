import { projects as localProjects } from "../config/projects";
import { BACKEND_NOT_CONNECTED_MESSAGE } from "./api";

const projectService = () => {
  return {
    getProjects: () => localProjects,

    getProject: (id) => localProjects.find((project) => project.id === String(id)),

    addProject: () => {
      throw new Error(BACKEND_NOT_CONNECTED_MESSAGE);
    },

    updateProject: () => {
      throw new Error(BACKEND_NOT_CONNECTED_MESSAGE);
    },

    deleteProject: () => {
      throw new Error(BACKEND_NOT_CONNECTED_MESSAGE);
    },
  };
};

export default projectService;