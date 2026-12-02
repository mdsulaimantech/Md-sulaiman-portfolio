import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import projectService from "../../services/projectService";
import ProjectForm from "../../components/admin/ProjectForm";

const EditProject = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const projectData = projectService();

  const project = projectData.getProject(id);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (payload) => {
    setIsSubmitting(true);
    setErrorMessage("");

    try {
      await projectData.updateProject(id, payload);
      navigate("/admin/projects");
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!project) {
    return (
      <section className="page-bg min-h-screen p-6 md:p-10">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl font-bold main-text mb-4">Project Not Found</h1>
          <button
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
          <p className="mb-6 rounded-lg border border-red-500/40 bg-red-500/10 p-4 text-red-400">
            {errorMessage}
          </p>
        )}

        <div className="surface-bg border theme-border rounded-xl p-6 md:p-8">
          <ProjectForm
            initialProject={project}
            onSubmit={handleSubmit}
            submitLabel="Update Project"
            isSubmitting={isSubmitting}
          />
        </div>
      </div>
    </section>
  );
};

export default EditProject;