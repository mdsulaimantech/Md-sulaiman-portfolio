import { fieldClass } from "./SettingsInput";

const HEX_PATTERN = /^#[0-9A-Fa-f]{6}$/;

const SettingsColorPicker = ({
  id,
  name,
  label,
  value,
  onChange,
  error,
  placeholder = "#7C3AED",
  required = false,
}) => {
  const isValid = HEX_PATTERN.test(value);

  return (
    <div>
      <label htmlFor={id} className="block text-sm muted-text mb-2">
        {label}
        {!required && " (optional)"}
      </label>

      <div className="flex items-center gap-3">
        <label
          className="relative h-12 w-12 shrink-0 cursor-pointer overflow-hidden rounded-lg border theme-border"
          style={{ backgroundColor: isValid ? value : "transparent" }}
          title="Pick a color"
        >
          <input
            type="color"
            aria-label={`${label} color picker`}
            value={isValid ? value : "#000000"}
            onChange={(e) => onChange(name, e.target.value.toUpperCase())}
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          />
        </label>

        <input
          id={id}
          type="text"
          name={name}
          value={value}
          onChange={(e) => onChange(name, e.target.value)}
          placeholder={placeholder}
          aria-invalid={error ? "true" : "false"}
          aria-describedby={error ? `${id}-error` : undefined}
          className={fieldClass(error)}
        />
      </div>

      {error && (
        <p id={`${id}-error`} className="text-red-400 text-sm mt-2">
          {error}
        </p>
      )}
    </div>
  );
};

export default SettingsColorPicker;