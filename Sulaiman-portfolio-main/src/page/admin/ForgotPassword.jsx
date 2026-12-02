import { useState } from "react";
import { Link } from "react-router-dom";
import authService from "../../services/authService";
import SettingsInput from "../../components/admin/settings/SettingsInput";
import SettingsSaveButton from "../../components/admin/settings/SettingsSaveButton";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (e) => {
    setEmail(e.target.value);
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const trimmedEmail = email.trim();
    setSuccessMessage("");

    if (!trimmedEmail) {
      setError("Email is required.");
      return;
    }

    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setError("Enter a valid email address.");
      return;
    }

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      await authService().requestPasswordReset(trimmedEmail);
      setSuccessMessage("If this email exists, a reset link will be sent.");
    } catch (err) {
      setErrorMessage(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="page-bg min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-md surface-bg border theme-border rounded-2xl p-8">
        <h1 className="text-2xl font-bold main-text mb-2">Forgot Password</h1>
        <p className="muted-text mb-6">
          Enter your admin email and we will send you a reset link.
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
          <SettingsInput
            id="forgotEmail"
            name="email"
            type="email"
            label="Email"
            value={email}
            onChange={handleChange}
            error={error}
            placeholder="name@example.com"
            required
          />

          <SettingsSaveButton
            isSubmitting={isSubmitting}
            label="Send Reset Link"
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

export default ForgotPassword;
