import { useState } from "react";
import settingsService from "../../../services/settingsService";
import SettingsInput from "./SettingsInput";
import SettingsToggle from "./SettingsToggle";
import SettingsSaveButton from "./SettingsSaveButton";

const emptyForm = {
  email: "",
  phone: "",
  location: "",
  contactFormEnabled: false,
  emailNotifications: false,
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[0-9+\-()\s]+$/;

const ContactSettingsForm = () => {
  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: "" });
  };

  const handleToggle = (name, value) => {
    setFormData({ ...formData, [name]: value });
  };

  const validate = () => {
    const newErrors = {};
    const email = formData.email.trim();
    const phone = formData.phone.trim();

    if (!email) {
      newErrors.email = "Contact email is required.";
    } else if (!EMAIL_PATTERN.test(email)) {
      newErrors.email = "Enter a valid email address.";
    }

    if (phone) {
      const digitCount = phone.replace(/\D/g, "").length;

      if (!PHONE_PATTERN.test(phone)) {
        newErrors.phone = "Phone can contain only digits, spaces, + - ( )";
      } else if (digitCount < 7 || digitCount > 15) {
        newErrors.phone = "Phone number must have 7 to 15 digits.";
      }
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);
    setSuccessMessage("");

    if (Object.keys(validationErrors).length > 0) return;

    const payload = {
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      location: formData.location.trim(),
      contactFormEnabled: formData.contactFormEnabled,
      emailNotifications: formData.emailNotifications,
    };

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      await settingsService().saveContactSettings(payload);
      setSuccessMessage("Contact settings saved.");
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
          id="contactEmail"
          name="email"
          type="email"
          label="Contact Email"
          value={formData.email}
          onChange={handleChange}
          error={errors.email}
          placeholder="name@example.com"
          required
        />

        <SettingsInput
          id="contactPhone"
          name="phone"
          type="tel"
          label="Phone Number"
          value={formData.phone}
          onChange={handleChange}
          error={errors.phone}
          placeholder="+880 ..."
        />

        <SettingsInput
          id="contactLocation"
          name="location"
          label="Location"
          value={formData.location}
          onChange={handleChange}
          error={errors.location}
        />
      </div>

      <div className="space-y-5 border-t theme-border pt-6">
        <SettingsToggle
          id="contactFormEnabled"
          name="contactFormEnabled"
          label="Contact Form"
          description="Allow visitors to send messages from the Contact page."
          checked={formData.contactFormEnabled}
          onChange={handleToggle}
        />

        <SettingsToggle
          id="emailNotifications"
          name="emailNotifications"
          label="Email Notifications"
          description="Get an email when a new message arrives."
          checked={formData.emailNotifications}
          onChange={handleToggle}
        />
      </div>

      <SettingsSaveButton
        isSubmitting={isSubmitting}
        label="Save Contact Settings"
      />
    </form>
  );
};

export default ContactSettingsForm;
