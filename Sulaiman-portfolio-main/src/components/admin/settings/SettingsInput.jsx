export const fieldClass = (hasError) =>
  `theme-input w-full rounded-lg px-4 py-3 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 ${
    hasError ? "border-red-500" : ""
  }`;

const SettingsInput = ({
  id,
  name,
  label,
  type = "text",
  value,
  onChange,
  error,
  placeholder,
  required = false,
}) => {
  return (
    <div>
      <label htmlFor={id} className="block text-sm muted-text mb-2">
        {label}
        {!required && " (optional)"}
      </label>

      <input
        id={id}
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        aria-invalid={error ? "true" : "false"}
        aria-describedby={error ? `${id}-error` : undefined}
        className={fieldClass(error)}
      />

      {error && (
        <p id={`${id}-error`} className="text-red-400 text-sm mt-2">
          {error}
        </p>
      )}
    </div>
  );
};

export default SettingsInput;