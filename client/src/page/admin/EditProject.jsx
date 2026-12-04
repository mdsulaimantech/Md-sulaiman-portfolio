import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import projectService from "../../services/projectService";
import useAuth from "../../hooks/useAuth";
import ProjectForm from "../../components/admin/ProjectForm";

const EditProject = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { logout } = useAuth();

  const [project, setProject] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isNotFound, setIsNotFound] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    let isActive = true;

    const loadProject = async () => {
      setIsLoading(true);

      try {
        const found = await projectService().getProject(id);

        if (!isActive) return;

        if (found) {
          setProject(found);
          setIsNotFound(false);
        } else {
          setIsNotFound(true);
        }
      } catch (error) {
        if (!isActive) return;

        if (error.status === 401) {
          await logout();
          return;
        }

        setErrorMessage(error.message);
      } finally {
        if (isActive) setIsLoading(false);
      }
    };

    loadProject();

    return () => {
      isActive = false;
    };
  }, [id, logout]);

  const handleSubmit = async (payload) => {
    if (isSubmitting) return;

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      await projectService().updateProject(id, payload);
      navigate("/admin/projects");
    } catch (error) {
      if (error.status === 401) {
        await logout();
        return;
      }

      setErrorMessage(error.message);
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <section className="page-bg min-h-screen p-6 md:p-10">
        <p className="muted-text text-center py-10">Loading project...</p>
      </section>
    );
  }

  if (isNotFound || !project) {
    return (
      <section className="page-bg min-h-screen p-6 md:p-10">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl font-bold main-text mb-4">
            Project Not Found
          </h1>

          {errorMessage && <p className="mb-4 text-red-400">{errorMessage}</p>}

          <button
            type="button"
            onClick={() => navigate("/admin/projects")}
            className="text-purple-400 hover:text-blue-400 transition-colors"
          >
            Back to Projects
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="page-bg min-h-screen p-6 md:p-10">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold main-text mb-8">Edit Project</h1>

        {errorMessage && (
          <p
            role="alert"
            className="mb-6 rounded-lg border border-red-500/40 bg-red-500/10 p-4 text-red-400"
          >
            {errorMessage}
          </p>
        )}

        <div className="surface-bg border theme-border rounded-xl p-6 md:p-8">
          <ProjectForm
            key={project.id}
            initialProject={project}
            onSubmit={handleSubmit}
            onCancel={() => navigate("/admin/projects")}
            submitLabel="Update Project"
            isSubmitting={isSubmitting}
          />
        </div>
      </div>
    </section>
  );
};

export default EditProject;
