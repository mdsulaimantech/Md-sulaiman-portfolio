import { useState } from "react";
import settingsService from "../../../services/settingsService";
import SettingsSelect from "./SettingsSelect";
import SettingsColorPicker from "./SettingsColorPicker";
import SettingsSaveButton from "./SettingsSaveButton";

const THEME_OPTIONS = ["Light", "Dark"];
const ANIMATION_OPTIONS = ["Enabled", "Reduced", "Disabled"];
const COLOR_FIELDS = ["primaryColor", "secondaryColor", "accentColor"];

const HEX_PATTERN = /^#[0-9A-Fa-f]{6}$/;

const toFormState = (appearance) => ({
  defaultTheme: appearance?.defaultTheme || "",
  primaryColor: appearance?.primaryColor || "",
  secondaryColor: appearance?.secondaryColor || "",
  accentColor: appearance?.accentColor || "",
  animation: appearance?.animation || "",
});

const AppearanceSettingsForm = ({ initialValues }) => {
  const [formData, setFormData] = useState(() => toFormState(initialValues));
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: "" });
  };

  const handleColorChange = (name, value) => {
    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: "" });
  };

  const validate = () => {
    const newErrors = {};

    COLOR_FIELDS.forEach((key) => {
      const value = formData[key].trim();

      if (value && !HEX_PATTERN.test(value)) {
        newErrors[key] = "Use a hex color like #7C3AED";
      }
    });

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    const validationErrors = validate();
    setErrors(validationErrors);
    setSuccessMessage("");

    if (Object.keys(validationErrors).length > 0) return;

    const payload = {
      defaultTheme: formData.defaultTheme,
      primaryColor: formData.primaryColor.trim(),
      secondaryColor: formData.secondaryColor.trim(),
      accentColor: formData.accentColor.trim(),
      animation: formData.animation,
    };

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      await settingsService().updateAppearance(payload);
      setSuccessMessage("Appearance settings saved.");
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      {errorMessage && (
        <p
          role="alert"
          className="rounded-lg border border-red-500/40 bg-red-500/10 p-4 text-red-400"
        >
          {errorMessage}
        </p>
      )}

      {successMessage && (
        <p
          role="status"
          className="rounded-lg border border-green-500/40 bg-green-500/10 p-4 text-green-400"
        >
          {successMessage}
        </p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <SettingsSelect
            id="defaultTheme"
            name="defaultTheme"
            label="Default Theme (for visitors)"
            value={formData.defaultTheme}
            onChange={handleChange}
            error={errors.defaultTheme}
            options={THEME_OPTIONS}
            placeholder="Select theme"
          />
          <p className="muted-text text-sm mt-2">
            Your own theme is changed with the toggle in the header.
          </p>
        </div>

        <div>
          <SettingsSelect
            id="animation"
            name="animation"
            label="Animation Preference"
            value={formData.animation}
            onChange={handleChange}
            error={errors.animation}
            options={ANIMATION_OPTIONS}
            placeholder="Select animation"
          />
          <p className="muted-text text-sm mt-2">
            Recommended: Enabled. Smooth and modern feel.
          </p>
        </div>

        <SettingsColorPicker
          id="primaryColor"
          name="primaryColor"
          label="Primary Color"
          value={formData.primaryColor}
          onChange={handleColorChange}
          error={errors.primaryColor}
          placeholder="#7C3AED"
        />

        <SettingsColorPicker
          id="secondaryColor"
          name="secondaryColor"
          label="Secondary Color"
          value={formData.secondaryColor}
          onChange={handleColorChange}
          error={errors.secondaryColor}
          placeholder="#2563EB"
        />

        <SettingsColorPicker
          id="accentColor"
          name="accentColor"
          label="Accent Color"
          value={formData.accentColor}
          onChange={handleColorChange}
          error={errors.accentColor}
          placeholder="#A855F7"
        />
      </div>

      <SettingsSaveButton isSubmitting={isSubmitting} label="Save Appearance" />
    </form>
  );
};

export default AppearanceSettingsForm;
