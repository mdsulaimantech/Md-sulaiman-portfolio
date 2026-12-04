import { useState } from "react";
import { useNavigate } from "react-router-dom";
import projectService from "../../services/projectService";
import useAuth from "../../hooks/useAuth";
import ProjectForm from "../../components/admin/ProjectForm";

const AddProject = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (payload) => {
    if (isSubmitting) return;

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      await projectService().addProject(payload);
      navigate("/admin/projects");
    } catch (error) {
      if (error.status === 401) {
        await logout();
        return;
      }

      // ব্যর্থ হলে form খোলা থাকে, লেখা হারায় না
      setErrorMessage(error.message);
      setIsSubmitting(false);
    }
  };

  return (
    <section className="page-bg min-h-screen p-6 md:p-10">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold main-text mb-8">Add New Project</h1>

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
            onSubmit={handleSubmit}
            onCancel={() => navigate("/admin/projects")}
            submitLabel="Save Project"
            isSubmitting={isSubmitting}
          />
        </div>
      </div>
    </section>
  );
};

export default AddProject;
