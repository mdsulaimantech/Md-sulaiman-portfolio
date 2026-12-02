const SettingsSection = ({ title, description, children }) => {
  return (
    <div className="surface-bg border theme-border rounded-xl p-6">
      <h2 className="text-xl font-bold main-text">{title}</h2>

      {description && <p className="muted-text mt-1 mb-6">{description}</p>}

      {!description && <div className="mb-6" />}

      {children}
    </div>
  );
};

export default SettingsSection;