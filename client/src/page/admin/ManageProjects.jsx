import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import projectService from "../../services/projectService";
import useAuth from "../../hooks/useAuth";
import ProjectTable from "../../components/admin/ProjectTable";
import DeleteModal from "../../components/admin/DeleteModal";

const ManageProjects = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const [projects, setProjects] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isDeleting, setIsDeleting] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // 401 মানে session শেষ: logout করলে ProtectedRoute নিজে login পাতায় পাঠায়
  const handleError = useCallback(
    async (error) => {
      if (error.status === 401) {
        await logout();
        return;
      }

      setErrorMessage(error.message);
    },
    [logout],
  );

  const loadProjects = useCallback(async () => {
    setIsLoading(true);

    try {
      const data = await projectService().getAdminProjects();

      setProjects(data);
      setErrorMessage("");
    } catch (error) {
      await handleError(error);
    } finally {
      setIsLoading(false);
    }
  }, [handleError]);

  useEffect(() => {
    loadProjects();
  }, [loadProjects]);

  const handleEdit = (project) => {
    navigate(`/admin/edit-project/${project.id}`);
  };

  const handleDelete = (id) => {
    setSelectedProject(id);
    setIsDeleteModalOpen(true);
  };

  const closeDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setSelectedProject(null);
  };

  const confirmDelete = async () => {
    if (!selectedProject || isDeleting) return;

    setIsDeleting(true);
    setSuccessMessage("");

    try {
      await projectService().deleteProject(selectedProject);

      closeDeleteModal();
      setSuccessMessage("Project deleted.");
      await loadProjects();
    } catch (error) {
      closeDeleteModal();
      await handleError(error);
    } finally {
      setIsDeleting(false);
    }
  };

  const hasProjects = projects.length > 0;

  return (
    <section className="page-bg min-h-screen p-6 md:p-10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <h1 className="text-3xl font-bold main-text">Manage Projects</h1>

          <button
            type="button"
            onClick={() => navigate("/admin/add-project")}
            className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
          >
            Add New Project
          </button>
        </div>

        {errorMessage && (
          <div
            role="alert"
            className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-red-500/40 bg-red-500/10 p-4 text-red-400"
          >
            <p>{errorMessage}</p>

            <button
              type="button"
              onClick={loadProjects}
              className="px-4 py-2 rounded-lg border border-red-500/60 hover:bg-red-600 hover:text-white transition"
            >
              Try again
            </button>
          </div>
        )}

        {successMessage && (
          <p
            role="status"
            className="mb-6 rounded-lg border border-green-500/40 bg-green-500/10 p-4 text-green-400"
          >
            {successMessage}
          </p>
        )}

        <div className="surface-bg border theme-border rounded-xl p-6">
          {isLoading && !hasProjects ? (
            <p className="muted-text text-center py-10">Loading projects...</p>
          ) : (
            <ProjectTable
              projects={projects}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          )}
        </div>

        <DeleteModal
          isOpen={isDeleteModalOpen}
          onClose={closeDeleteModal}
          onConfirm={confirmDelete}
          title="Delete this project?"
          message="This project will be permanently deleted. This action cannot be undone."
        />
      </div>
    </section>
  );
};

export default ManageProjects;
