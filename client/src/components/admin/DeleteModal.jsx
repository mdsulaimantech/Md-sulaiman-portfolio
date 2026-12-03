const DeleteModal = ({
  isOpen,
  onClose,
  onConfirm,
  title = "Delete this project?",
  message = "This action cannot be undone.",
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="w-full max-w-md surface-bg border theme-border rounded-xl p-6">
        <h2 className="text-xl font-bold main-text mb-3">{title}</h2>

        <p className="muted-text mb-6">{message}</p>

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg border theme-border main-text"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteModal;