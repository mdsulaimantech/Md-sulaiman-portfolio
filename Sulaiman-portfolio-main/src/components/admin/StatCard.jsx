const StatCard = ({ title, value }) => {
  return (
    <div className="surface-bg border theme-border rounded-xl p-6">
      <p className="muted-text text-sm">{title}</p>

      <p className="mt-2 text-3xl font-bold main-text">{value ?? "—"}</p>
    </div>
  );
};

export default StatCard;