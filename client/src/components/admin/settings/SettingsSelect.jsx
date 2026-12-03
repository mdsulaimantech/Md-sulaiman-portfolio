import { fieldClass } from "./SettingsInput";

const SettingsSelect = ({
  id,
  name,
  label,
  value,
  onChange,
  error,
  options,
  placeholder = "Select an option",
  required = false,
}) => {
  return (
    <div>
      <label htmlFor={id} className="block text-sm muted-text mb-2">
        {label}
        {!required && " (optional)"}
      </label>

      <select
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        aria-invalid={error ? "true" : "false"}
        aria-describedby={error ? `${id}-error` : undefined}
        className={fieldClass(error)}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>

      {error && (
        <p id={`${id}-error`} className="text-red-400 text-sm mt-2">
          {error}
        </p>
      )}
    </div>
  );
};

export default SettingsSelect;