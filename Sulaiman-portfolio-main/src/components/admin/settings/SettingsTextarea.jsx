import { fieldClass } from "./SettingsInput";

const SettingsTextarea = ({
  id,
  name,
  label,
  value,
  onChange,
  error,
  placeholder,
  rows = 4,
  maxLength,
  required = false,
}) => {
  return (
    <div>
      <label htmlFor={id} className="block text-sm muted-text mb-2">
        {label}
        {!required && " (optional)"}
      </label>

      <textarea
        id={id}
        name={name}
        rows={rows}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        maxLength={maxLength}
        aria-invalid={error ? "true" : "false"}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`${fieldClass(error)} resize-none`}
      />

      <div className="flex justify-between gap-4 mt-2">
        {error ? (
          <p id={`${id}-error`} className="text-red-400 text-sm">
            {error}
          </p>
        ) : (
          <span />
        )}

        {maxLength && (
          <p className="muted-text text-sm shrink-0">
            {value.length}/{maxLength}
          </p>
        )}
      </div>
    </div>
  );
};

export default SettingsTextarea;