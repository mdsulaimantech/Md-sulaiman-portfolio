import { useState } from "react";
import { useNavigate } from "react-router-dom";
import projectService from "../../services/projectService";
import ProjectForm from "../../components/admin/ProjectForm";

const AddProject = () => {
  const navigate = useNavigate();
  const projectData = projectService();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (payload) => {
    setIsSubmitting(true);
    setErrorMessage("");

    try {
      await projectData.addProject(payload);
      navigate("/admin/projects");
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="page-bg min-h-screen p-6 md:p-10">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold main-text mb-8">Add New Project</h1>

        {errorMessage && (
          <p className="mb-6 rounded-lg border border-red-500/40 bg-red-500/10 p-4 text-red-400">
            {errorMessage}
          </p>
        )}

        <div className="surface-bg border theme-border rounded-xl p-6 md:p-8">
          <ProjectForm
            onSubmit={handleSubmit}
            submitLabel="Save Project"
            isSubmitting={isSubmitting}
          />
        </div>
      </div>
    </section>
  );
};

export default AddProject;