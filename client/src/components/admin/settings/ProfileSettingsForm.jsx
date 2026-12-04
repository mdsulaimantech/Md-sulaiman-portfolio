import { useState } from "react";
import settingsService from "../../../services/settingsService";
import SettingsInput from "./SettingsInput";
import SettingsTextarea from "./SettingsTextarea";
import SettingsSelect from "./SettingsSelect";
import SettingsSaveButton from "./SettingsSaveButton";

const AVAILABILITY_OPTIONS = ["Available for Work", "Not Available"];
const INTRO_MAX_LENGTH = 200;

const toFormState = (profile) => ({
  fullName: profile?.fullName || "",
  title: profile?.title || "",
  profileImage: profile?.profileImage || "",
  shortIntro: profile?.shortIntro || "",
  about: profile?.about || "",
  location: profile?.location || "",
  resumeUrl: profile?.resumeUrl || "",
  availability: profile?.availability || "",
});

const isValidUrl = (value) => /^https?:\/\/.+/.test(value);

const ProfileSettingsForm = ({ initialValues }) => {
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

    if (!formData.fullName.trim())
      newErrors.fullName = "Full name is required.";
    if (!formData.title.trim())
      newErrors.title = "Professional title is required.";

    if (!formData.shortIntro.trim()) {
      newErrors.shortIntro = "Short introduction is required.";
    } else if (formData.shortIntro.trim().length > INTRO_MAX_LENGTH) {
      newErrors.shortIntro = `Short introduction must be ${INTRO_MAX_LENGTH} characters or less.`;
    }

    if (!formData.availability)
      newErrors.availability = "Please select availability.";

    if (
      formData.profileImage.trim() &&
      !isValidUrl(formData.profileImage.trim())
    ) {
      newErrors.profileImage = "Image URL must start with http:// or https://";
    }

    if (formData.resumeUrl.trim() && !isValidUrl(formData.resumeUrl.trim())) {
      newErrors.resumeUrl = "Resume URL must start with http:// or https://";
    }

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
      fullName: formData.fullName.trim(),
      title: formData.title.trim(),
      profileImage: formData.profileImage.trim(),
      shortIntro: formData.shortIntro.trim(),
      about: formData.about.trim(),
      location: formData.location.trim(),
      resumeUrl: formData.resumeUrl.trim(),
      availability: formData.availability,
    };

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      await settingsService().updateProfile(payload);
      setSuccessMessage("Profile settings saved.");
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
          id="fullName"
          name="fullName"
          label="Full Name"
          value={formData.fullName}
          onChange={handleChange}
          error={errors.fullName}
          required
        />

        <SettingsInput
          id="title"
          name="title"
          label="Professional Title"
          value={formData.title}
          onChange={handleChange}
          error={errors.title}
          required
        />

        <SettingsInput
          id="location"
          name="location"
          label="Location"
          value={formData.location}
          onChange={handleChange}
          error={errors.location}
        />

        <SettingsSelect
          id="availability"
          name="availability"
          label="Availability Status"
          value={formData.availability}
          onChange={handleChange}
          error={errors.availability}
          options={AVAILABILITY_OPTIONS}
          placeholder="Select availability"
          required
        />

        <SettingsInput
          id="profileImage"
          name="profileImage"
          label="Profile Image URL"
          value={formData.profileImage}
          onChange={handleChange}
          error={errors.profileImage}
          placeholder="https://..."
        />

        <SettingsInput
          id="resumeUrl"
          name="resumeUrl"
          label="Resume URL"
          value={formData.resumeUrl}
          onChange={handleChange}
          error={errors.resumeUrl}
          placeholder="https://..."
        />
      </div>

      <SettingsTextarea
        id="shortIntro"
        name="shortIntro"
        label="Short Introduction"
        value={formData.shortIntro}
        onChange={handleChange}
        error={errors.shortIntro}
        rows={3}
        maxLength={INTRO_MAX_LENGTH}
        required
      />

      <SettingsTextarea
        id="about"
        name="about"
        label="About Description"
        value={formData.about}
        onChange={handleChange}
        error={errors.about}
        rows={6}
      />

      <SettingsSaveButton isSubmitting={isSubmitting} label="Save Profile" />
    </form>
  );
};

export default ProfileSettingsForm;
