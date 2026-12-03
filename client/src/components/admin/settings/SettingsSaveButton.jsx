const SettingsSaveButton = ({ isSubmitting, label = "Save Changes" }) => {
  return (
    <button
      type="submit"
      disabled={isSubmitting}
      className="px-6 py-3 rounded-lg bg-purple-600 hover:bg-purple-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold transition"
    >
      {isSubmitting ? "Saving..." : label}
    </button>
  );
};

export default SettingsSaveButton;