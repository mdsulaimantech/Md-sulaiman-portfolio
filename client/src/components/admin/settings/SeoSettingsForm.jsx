import { useState } from "react";
import settingsService from "../../../services/settingsService";
import SettingsInput from "./SettingsInput";
import SettingsTextarea from "./SettingsTextarea";
import SettingsSaveButton from "./SettingsSaveButton";

const TITLE_LIMIT = 60;
const DESCRIPTION_LIMIT = 160;

const toFormState = (seo) => ({
  siteTitle: seo?.siteTitle || "",
  metaDescription: seo?.metaDescription || "",
  metaKeywords: (seo?.metaKeywords || []).join(", "),
  ogImage: seo?.ogImage || "",
  favicon: seo?.favicon || "",
});

const isHttpsUrl = (value) => /^https:\/\/.+/.test(value);
const isFaviconPath = (value) => /^(\/[^/].*|https?:\/\/.+)$/.test(value);

const CharCount = ({ length, limit }) => {
  const isOver = length > limit;

  return (
    <p className={`text-sm mt-2 ${isOver ? "text-yellow-500" : "muted-text"}`}>
      {length}/{limit} characters
      {isOver &&
        " – longer than recommended, may be cut off in search results."}
    </p>
  );
};

const SeoSettingsForm = ({ initialValues }) => {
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
    const ogImage = formData.ogImage.trim();
    const favicon = formData.favicon.trim();

    if (!formData.siteTitle.trim())
      newErrors.siteTitle = "Website title is required.";

    if (ogImage && !isHttpsUrl(ogImage)) {
      newErrors.ogImage = "Open Graph image must start with https://";
    }

    if (favicon && !isFaviconPath(favicon)) {
      newErrors.favicon =
        "Use a path like /favicon.svg or a full http(s):// link";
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
      siteTitle: formData.siteTitle.trim(),
      metaDescription: formData.metaDescription.trim(),
      metaKeywords: formData.metaKeywords
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
      ogImage: formData.ogImage.trim(),
      favicon: formData.favicon.trim(),
    };

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      await settingsService().updateSeo(payload);
      setSuccessMessage("SEO settings saved.");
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

      <div>
        <SettingsInput
          id="siteTitle"
          name="siteTitle"
          label="Website Title"
          value={formData.siteTitle}
          onChange={handleChange}
          error={errors.siteTitle}
          required
        />
        <CharCount length={formData.siteTitle.length} limit={TITLE_LIMIT} />
      </div>

      <div>
        <SettingsTextarea
          id="metaDescription"
          name="metaDescription"
          label="Meta Description"
          value={formData.metaDescription}
          onChange={handleChange}
          error={errors.metaDescription}
          rows={3}
        />
        <CharCount
          length={formData.metaDescription.length}
          limit={DESCRIPTION_LIMIT}
        />
      </div>

      <SettingsInput
        id="metaKeywords"
        name="metaKeywords"
        label="Meta Keywords (comma separated)"
        value={formData.metaKeywords}
        onChange={handleChange}
        error={errors.metaKeywords}
        placeholder="React, Node.js, Full-Stack"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <SettingsInput
          id="ogImage"
          name="ogImage"
          label="Open Graph Image URL"
          value={formData.ogImage}
          onChange={handleChange}
          error={errors.ogImage}
          placeholder="https://example.com/image.png"
        />

        <SettingsInput
          id="favicon"
          name="favicon"
          label="Favicon URL"
          value={formData.favicon}
          onChange={handleChange}
          error={errors.favicon}
          placeholder="/favicon.svg"
        />
      </div>

      <SettingsSaveButton
        isSubmitting={isSubmitting}
        label="Save SEO Settings"
      />
    </form>
  );
};

export default SeoSettingsForm;
