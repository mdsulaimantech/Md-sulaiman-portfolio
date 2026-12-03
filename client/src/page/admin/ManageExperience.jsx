import { useCallback, useEffect, useState } from "react";
import experienceService from "../../services/experienceService";
import useAuth from "../../hooks/useAuth";
import ExperienceForm from "../../components/admin/ExperienceForm";
import ExperienceTable from "../../components/admin/ExperienceTable";
import DeleteModal from "../../components/admin/DeleteModal";

const ManageExperience = () => {
  const { logout } = useAuth();

  const [experiences, setExperiences] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [editingExperience, setEditingExperience] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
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
    [logout]
  );

  const loadExperiences = useCallback(async () => {
    setIsLoading(true);

    try {
      const data = await experienceService().getExperiences();

      setExperiences(data);
      setErrorMessage("");
    } catch (error) {
      await handleError(error);
    } finally {
      setIsLoading(false);
    }
  }, [handleError]);

  useEffect(() => {
    loadExperiences();
  }, [loadExperiences]);

  // Backend আগে থেকেই সাজিয়ে পাঠায়, তাই এখানে আর sort লাগে না
  const professional = experiences.filter((item) => item.type !== "Learning");
  const learning = experiences.filter((item) => item.type === "Learning");

  const openAddForm = () => {
    setEditingExperience(null);
    setIsFormOpen(true);
    setErrorMessage("");
    setSuccessMessage("");
  };

  const handleEdit = (experience) => {
    setEditingExperience(experience);
    setIsFormOpen(true);
    setErrorMessage("");
    setSuccessMessage("");
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setEditingExperience(null);
  };

  const handleSubmit = async (payload) => {
    if (isSaving) return;

    setIsSaving(true);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      if (editingExperience) {
        await experienceService().updateExperience(editingExperience.id, payload);
      } else {
        await experienceService().addExperience(payload);
      }

      setSuccessMessage(editingExperience ? "Experience updated." : "Experience added.");
      closeForm();
      await loadExperiences();
    } catch (error) {
      // ব্যর্থ হলে form খোলা থাকে, যাতে লেখা হারিয়ে না যায়
      await handleError(error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = (id) => {
    setDeleteId(id);
  };

  const confirmDelete = async () => {
    const id = deleteId;

    setDeleteId(null);

    try {
      await experienceService().deleteExperience(id);

      setErrorMessage("");
      setSuccessMessage("Experience deleted.");
      await loadExperiences();
    } catch (error) {
      setSuccessMessage("");
      await handleError(error);
    }
  };

  const hasExperiences = experiences.length > 0;

  return (
    <section className="page-bg min-h-screen p-6 md:p-10">
      <div className="max-w-7xl mx-auto">

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <h1 className="text-3xl font-bold main-text">
            Manage Experience
          </h1>

          {!isFormOpen && (
            <button
              type="button"
              onClick={openAddForm}
              className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
            >
              Add Experience
            </button>
          )}
        </div>

        {errorMessage && (
          <div
            role="alert"
            className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-red-500/40 bg-red-500/10 p-4 text-red-400"
          >
            <p>{errorMessage}</p>

            <button
              type="button"
              onClick={loadExperiences}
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

        {isFormOpen && (
          <div className="surface-bg border theme-border rounded-xl p-6 mb-8">
            <h2 className="text-xl font-bold main-text mb-6">
              {editingExperience ? "Edit Experience" : "Add Experience"}
            </h2>

            <ExperienceForm
              key={editingExperience ? editingExperience.id : "new"}
              initialExperience={editingExperience}
              onSubmit={handleSubmit}
              onCancel={closeForm}
              isSaving={isSaving}
              submitLabel={editingExperience ? "Update Experience" : "Save Experience"}
            />
          </div>
        )}

        {isLoading && !hasExperiences && (
          <p className="muted-text text-center py-10">Loading experiences...</p>
        )}

        {(hasExperiences || !isLoading) && (
          <>
            <div className="surface-bg border theme-border rounded-xl p-6 mb-8">
              <h2 className="text-xl font-bold main-text mb-4">Professional Experience</h2>
              <ExperienceTable
                experiences={professional}
                onEdit={handleEdit}
                onDelete={handleDelete}
                emptyMessage="No professional experience added yet."
              />
            </div>

            <div className="surface-bg border theme-border rounded-xl p-6">
              <h2 className="text-xl font-bold main-text mb-4">Learning Experience</h2>
              <ExperienceTable
                experiences={learning}
                onEdit={handleEdit}
                onDelete={handleDelete}
                emptyMessage="No learning experience added yet."
              />
            </div>
          </>
        )}

        <DeleteModal
          isOpen={deleteId !== null}
          onClose={() => setDeleteId(null)}
          onConfirm={confirmDelete}
          title="Delete this experience?"
          message="This experience will be permanently deleted. This action cannot be undone."
        />

      </div>
    </section>
  );
};

export default ManageExperience;