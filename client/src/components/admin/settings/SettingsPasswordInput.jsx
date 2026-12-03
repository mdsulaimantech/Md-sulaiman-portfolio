import { useState } from "react";
import { fieldClass } from "./SettingsInput";

const SettingsPasswordInput = ({
  id,
  name,
  label,
  value,
  onChange,
  error,
  autoComplete,
  placeholder,
  required = false,
}) => {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div>
      <label htmlFor={id} className="block text-sm muted-text mb-2">
        {label}
        {!required && " (optional)"}
      </label>

      <div className="relative">
        <input
          id={id}
          type={isVisible ? "text" : "password"}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-invalid={error ? "true" : "false"}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`${fieldClass(error)} pr-20`}
        />

        <button
          type="button"
          onClick={() => setIsVisible(!isVisible)}
          aria-label={isVisible ? `Hide ${label}` : `Show ${label}`}
          aria-pressed={isVisible}
          className="absolute inset-y-0 right-0 px-4 text-sm muted-text hover:text-purple-400 transition"
        >
          {isVisible ? "Hide" : "Show"}
        </button>
      </div>

      {error && (
        <p id={`${id}-error`} className="text-red-400 text-sm mt-2">
          {error}
        </p>
      )}
    </div>
  );
};

export default SettingsPasswordInput;