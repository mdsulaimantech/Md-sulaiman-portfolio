import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import authService from "../../services/authService";
import SettingsPasswordInput from "../../components/admin/settings/SettingsPasswordInput";
import SettingsSaveButton from "../../components/admin/settings/SettingsSaveButton";

const MIN_PASSWORD_LENGTH = 8;

const emptyForm = {
  newPassword: "",
  confirmPassword: "",
};

const ResetPassword = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");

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

  const validate = () => {
    const newErrors = {};
    const { newPassword, confirmPassword } = formData;

    if (!newPassword) {
      newErrors.newPassword = "New password is required.";
    } else if (newPassword.length < MIN_PASSWORD_LENGTH) {
      newErrors.newPassword = `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`;
    } else if (
      !/[a-z]/.test(newPassword) ||
      !/[A-Z]/.test(newPassword) ||
      !/\d/.test(newPassword)
    ) {
      newErrors.newPassword =
        "Password needs an uppercase letter, a lowercase letter and a number.";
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

    const validationErrors = validate();
    setErrors(validationErrors);
    setSuccessMessage("");

    if (Object.keys(validationErrors).length > 0) return;

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      await authService().resetPassword(token, formData.newPassword);
      setFormData(emptyForm);
      setSuccessMessage("Password updated. You can now log in.");
    } catch (err) {
      setErrorMessage(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!token) {
    return (
      <section className="page-bg min-h-screen flex items-center justify-center p-6">
        <div className="w-full max-w-md surface-bg border theme-border rounded-2xl p-8">
          <h1 className="text-2xl font-bold main-text mb-2">
            Invalid Reset Link
          </h1>
          <p className="muted-text mb-6">
            This reset link is missing or invalid. Please request a new one.
          </p>

          <Link
            to="/admin/forgot-password"
            className="inline-block px-6 py-3 rounded-lg bg-purple-600 hover:bg-purple-700 text-white font-semibold transition"
          >
            Request new link
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="page-bg min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-md surface-bg border theme-border rounded-2xl p-8">
        <h1 className="text-2xl font-bold main-text mb-2">Reset Password</h1>
        <p className="muted-text mb-6">
          Choose a new password for your admin account.
        </p>

        {errorMessage && (
          <p
            role="alert"
            className="mb-6 rounded-lg border border-red-500/40 bg-red-500/10 p-4 text-red-400"
          >
            {errorMessage}
          </p>
        )}

        {successMessage && (
          <p
            role="status"
            className="mb-6 rounded-lg border border-green-500/40 bg-green-500/10 p-4 text-green-400"
          >
            {successMessage}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          <div>
            <SettingsPasswordInput
              id="resetNewPassword"
              name="newPassword"
              label="New Password"
              value={formData.newPassword}
              onChange={handleChange}
              error={errors.newPassword}
              autoComplete="new-password"
              required
            />
            <p className="muted-text text-sm mt-2">
              At least {MIN_PASSWORD_LENGTH} characters, with an uppercase
              letter, a lowercase letter and a number.
            </p>
          </div>

          <SettingsPasswordInput
            id="resetConfirmPassword"
            name="confirmPassword"
            label="Confirm New Password"
            value={formData.confirmPassword}
            onChange={handleChange}
            error={errors.confirmPassword}
            autoComplete="new-password"
            required
          />

          <SettingsSaveButton
            isSubmitting={isSubmitting}
            label="Reset Password"
          />
        </form>

        <Link
          to="/admin/login"
          className="inline-block mt-6 text-sm muted-text hover:text-purple-400 transition"
        >
          ← Back to login
        </Link>
      </div>
    </section>
  );
};

export default ResetPassword;
