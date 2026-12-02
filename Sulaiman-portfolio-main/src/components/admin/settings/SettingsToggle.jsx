const SettingsToggle = ({
  id,
  name,
  label,
  description,
  checked,
  onChange,
}) => {
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <label
          htmlFor={id}
          className="block main-text font-medium cursor-pointer"
        >
          {label}
        </label>

        {description && (
          <p id={`${id}-description`} className="muted-text text-sm mt-1">
            {description}
          </p>
        )}
      </div>

      <button
        type="button"
        id={id}
        role="switch"
        aria-checked={checked}
        aria-describedby={description ? `${id}-description` : undefined}
        onClick={() => onChange(name, !checked)}
        className={`relative inline-flex h-6 w-11 shrink-0 rounded-full transition outline-none focus-visible:ring-2 focus-visible:ring-purple-500/60 ${
          checked ? "bg-purple-600" : "bg-gray-500/40"
        }`}
      >
        <span
          className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white transition-transform ${
            checked ? "translate-x-5" : "translate-x-0"
          }`}
        />
      </button>
    </div>
  );
};

export default SettingsToggle;
