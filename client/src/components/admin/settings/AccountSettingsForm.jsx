import { useState } from "react";
import settingsService from "../../../services/settingsService";
import SettingsInput from "./SettingsInput";
import SettingsPasswordInput from "./SettingsPasswordInput";
import SettingsSaveButton from "./SettingsSaveButton";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 8;

const emptyPasswords = {
  currentPassword: "",
  newPassword: "",
  confirmPassword: "",
};

const AccountSettingsForm = ({ initialEmail }) => {
  const [formData, setFormData] = useState(() => ({
    email: initialEmail || "",
    ...emptyPasswords,
  }));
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
    const email = formData.email.trim();
    const { currentPassword, newPassword, confirmPassword } = formData;

    if (!email) {
      newErrors.email = "Admin email is required.";
    } else if (!EMAIL_PATTERN.test(email)) {
      newErrors.email = "Enter a valid email address.";
    }

    if (!currentPassword) {
      newErrors.currentPassword = "Current password is required.";
    }

    if (!newPassword) {
      newErrors.newPassword = "New password is required.";
    } else if (newPassword.length < MIN_PASSWORD_LENGTH) {
      newErrors.newPassword = `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`;
    } else if (new TextEncoder().encode(newPassword).length > 72) {
      newErrors.newPassword = "Password is too long (maximum 72 bytes).";
    } else if (
      !/[a-z]/.test(newPassword) ||
      !/[A-Z]/.test(newPassword) ||
      !/\d/.test(newPassword)
    ) {
      newErrors.newPassword =
        "Password needs an uppercase letter, a lowercase letter and a number.";
    } else if (newPassword === currentPassword) {
      newErrors.newPassword =
        "New password must be different from the current password.";
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = "Please confirm the new password.";
    } else if (confirmPassword !== newPassword) {
      newErrors.confirmPassword = "Passwords do not match.";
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
      email: formData.email.trim(),
      currentPassword: formData.currentPassword,
      newPassword: formData.newPassword,
    };

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const account = await settingsService().updateAccount(payload);

      setFormData({
        email: account?.email || payload.email,
        ...emptyPasswords,
      });
      setSuccessMessage(
        "Account updated. This browser stays logged in; other sessions were logged out.",
      );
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

      <div className="max-w-xl space-y-6">
        <SettingsInput
          id="adminEmail"
          name="email"
          type="email"
          label="Admin Email"
          value={formData.email}
          onChange={handleChange}
          error={errors.email}
          placeholder="name@example.com"
          required
        />

        <SettingsPasswordInput
          id="currentPassword"
          name="currentPassword"
          label="Current Password"
          value={formData.currentPassword}
          onChange={handleChange}
          error={errors.currentPassword}
          autoComplete="current-password"
          required
        />

        <div>
          <SettingsPasswordInput
            id="newPassword"
            name="newPassword"
            label="New Password"
            value={formData.newPassword}
            onChange={handleChange}
            error={errors.newPassword}
            autoComplete="new-password"
            required
          />
          <p className="muted-text text-sm mt-2">
            At least {MIN_PASSWORD_LENGTH} characters, with an uppercase letter,
            a lowercase letter and a number.
          </p>
        </div>

        <SettingsPasswordInput
          id="confirmPassword"
          name="confirmPassword"
          label="Confirm New Password"
          value={formData.confirmPassword}
          onChange={handleChange}
          error={errors.confirmPassword}
          autoComplete="new-password"
          required
        />
      </div>

      <SettingsSaveButton isSubmitting={isSubmitting} label="Update Account" />
    </form>
  );
};

export default AccountSettingsForm;
