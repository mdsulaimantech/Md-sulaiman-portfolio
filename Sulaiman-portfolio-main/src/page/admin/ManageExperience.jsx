import { useState, useEffect } from "react";
import experienceService from "../../services/experienceService";
import ExperienceForm from "../../components/admin/ExperienceForm";
import ExperienceTable from "../../components/admin/ExperienceTable";
import DeleteModal from "../../components/admin/DeleteModal";

const sortExperiences = (list) =>
  [...list].sort(
    (a, b) =>
      b.startDate.localeCompare(a.startDate) ||
      Number(a.displayOrder) - Number(b.displayOrder)
  );

const ManageExperience = () => {
  const [experiences, setExperiences] = useState([]);
  const [editingExperience, setEditingExperience] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const experienceData = experienceService();

  useEffect(() => {
    setExperiences(experienceService().getExperiences());
  }, []);

  const sorted = sortExperiences(experiences);
  const professional = sorted.filter((item) => item.type !== "Learning");
  const learning = sorted.filter((item) => item.type === "Learning");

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

  const handleSubmit = (payload) => {
    try {
      const updated = editingExperience
        ? experienceData.updateExperience(editingExperience.id, payload)
        : experienceData.addExperience(payload);

      setExperiences(updated);
      setErrorMessage("");
      setSuccessMessage(editingExperience ? "Experience updated." : "Experience added.");
      closeForm();
    } catch (error) {
      setSuccessMessage("");
      setErrorMessage(error.message);
    }
  };

  const handleDelete = (id) => {
    setDeleteId(id);
  };

  const confirmDelete = () => {
    try {
      setExperiences(experienceData.deleteExperience(deleteId));
      setErrorMessage("");
      setSuccessMessage("Experience deleted.");
    } catch (error) {
      setSuccessMessage("");
      setErrorMessage(error.message);
    } finally {
      setDeleteId(null);
    }
  };

  return (
    <section className="page-bg min-h-screen p-6 md:p-10">
      <div className="max-w-7xl mx-auto">

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
          <h1 className="text-3xl font-bold main-text">
            Manage Experience
          </h1>

          {!isFormOpen && (
            <button
              onClick={openAddForm}
              className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
            >
              Add Experience
            </button>
          )}
        </div>

        <p className="muted-text mb-8">
          Local only: data is saved in this browser only. It does not appear on the public site yet.
        </p>

        {errorMessage && (
          <p className="mb-6 rounded-lg border border-red-500/40 bg-red-500/10 p-4 text-red-400">
            {errorMessage}
          </p>
        )}

        {successMessage && (
          <p className="mb-6 rounded-lg border border-green-500/40 bg-green-500/10 p-4 text-green-400">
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
              submitLabel={editingExperience ? "Update Experience" : "Save Experience"}
            />
          </div>
        )}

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

        <DeleteModal
          isOpen={deleteId !== null}
          onClose={() => setDeleteId(null)}
          onConfirm={confirmDelete}
          title="Delete this experience?"
        />

      </div>
    </section>
  );
};

export default ManageExperience;