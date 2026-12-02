import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import projectService from "../../services/projectService";
import ProjectTable from "../../components/admin/ProjectTable";
import DeleteModal from "../../components/admin/DeleteModal";

const ManageProjects = () => {
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const navigate = useNavigate();
  const projectData = projectService();

  useEffect(() => {
    setProjects(projectData.getProjects());
  }, []);

  const handleEdit = (project) => {
    navigate(`/admin/edit-project/${project.id}`);
  };

  const handleDelete = (id) => {
    setSelectedProject(id);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    try {
      const updatedProjects = projectData.deleteProject(selectedProject);

      setProjects(updatedProjects);
      setErrorMessage("");
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsDeleteModalOpen(false);
      setSelectedProject(null);
    }
  };

  return (
    <section className="page-bg min-h-screen p-6 md:p-10">
      <div className="max-w-7xl mx-auto">

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <h1 className="text-3xl font-bold main-text">
            Manage Projects
          </h1>

          <button
            onClick={() => navigate("/admin/add-project")}
            className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
          >
            Add New Project
          </button>
        </div>

        {errorMessage && (
          <p className="mb-6 rounded-lg border border-red-500/40 bg-red-500/10 p-4 text-red-400">
            {errorMessage}
          </p>
        )}

        <div className="surface-bg border theme-border rounded-xl p-6">
          <ProjectTable
            projects={projects}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </div>

        <DeleteModal
          isOpen={isDeleteModalOpen}
          onClose={() => setIsDeleteModalOpen(false)}
          onConfirm={confirmDelete}
        />

      </div>
    </section>
  );
};

export default ManageProjects;