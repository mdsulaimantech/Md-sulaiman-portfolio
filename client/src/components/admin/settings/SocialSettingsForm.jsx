import { useState } from "react";
import settingsService from "../../../services/settingsService";
import SettingsInput from "./SettingsInput";
import SettingsSaveButton from "./SettingsSaveButton";

const FIELDS = ["github", "linkedin", "facebook", "instagram"];

const toFormState = (social) => ({
  github: social?.github || "",
  linkedin: social?.linkedin || "",
  facebook: social?.facebook || "",
  instagram: social?.instagram || "",
});

const isValidUrl = (value) => /^https?:\/\/.+/.test(value);

const SocialSettingsForm = ({ initialValues }) => {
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

  const validate = () => {
    const newErrors = {};

    FIELDS.forEach((key) => {
      const value = formData[key].trim();

      if (value && !isValidUrl(value)) {
        newErrors[key] = "Link must start with http:// or https://";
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
      github: formData.github.trim(),
      linkedin: formData.linkedin.trim(),
      facebook: formData.facebook.trim(),
      instagram: formData.instagram.trim(),
    };

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      await settingsService().updateSocial(payload);
      setSuccessMessage("Social links saved.");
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
        <SettingsInput
          id="github"
          name="github"
          label="GitHub"
          value={formData.github}
          onChange={handleChange}
          error={errors.github}
          placeholder="https://github.com/..."
        />

        <SettingsInput
          id="linkedin"
          name="linkedin"
          label="LinkedIn"
          value={formData.linkedin}
          onChange={handleChange}
          error={errors.linkedin}
          placeholder="https://www.linkedin.com/in/..."
        />

        <SettingsInput
          id="facebook"
          name="facebook"
          label="Facebook"
          value={formData.facebook}
          onChange={handleChange}
          error={errors.facebook}
          placeholder="https://www.facebook.com/..."
        />

        <SettingsInput
          id="instagram"
          name="instagram"
          label="Instagram"
          value={formData.instagram}
          onChange={handleChange}
          error={errors.instagram}
          placeholder="https://www.instagram.com/..."
        />
      </div>

      <SettingsSaveButton
        isSubmitting={isSubmitting}
        label="Save Social Links"
      />
    </form>
  );
};

export default SocialSettingsForm;
