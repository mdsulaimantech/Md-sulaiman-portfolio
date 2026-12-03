import { useState } from "react";
import {
  EXPERIENCE_TYPES,
  EMPLOYMENT_TYPES,
  EXPERIENCE_STATUSES,
} from "../../services/experienceService";

const DESCRIPTION_MAX = 1000;

const emptyForm = {
  type: "",
  title: "",
  company: "",
  employmentType: "",
  location: "",
  startDate: "",
  endDate: "",
  isCurrent: false,
  description: "",
  responsibilities: "",
  technologies: "",
  displayOrder: "0",
  status: "Draft",
};

const toFormState = (experience) => {
  if (!experience) return emptyForm;

  return {
    type: experience.type || "",
    title: experience.title || "",
    company: experience.company || "",
    employmentType: experience.employmentType || "",
    location: experience.location || "",
    startDate: experience.startDate || "",
    endDate: experience.endDate || "",
    isCurrent: Boolean(experience.isCurrent),
    description: experience.description || "",
    responsibilities: (experience.responsibilities || []).join("\n"),
    technologies: (experience.technologies || []).join(", "),
    displayOrder: String(experience.displayOrder ?? 0),
    status: experience.status || "Draft",
  };
};

const inputClass = (hasError) =>
  `theme-input w-full rounded-lg px-4 py-3 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 ${
    hasError ? "border-red-500" : ""
  }`;

const ExperienceForm = ({
  initialExperience,
  onSubmit,
  onCancel,
  submitLabel,
  isSaving = false,
}) => {
  const [formData, setFormData] = useState(() =>
    toFormState(initialExperience),
  );
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const nextValue = type === "checkbox" ? checked : value;

    const nextData = { ...formData, [name]: nextValue };
    const nextErrors = { ...errors, [name]: "" };

    if (name === "isCurrent" && checked) {
      nextData.endDate = "";
      nextErrors.endDate = "";
    }

    setFormData(nextData);
    setErrors(nextErrors);
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.type) newErrors.type = "Experience type is required.";
    if (!formData.title.trim()) newErrors.title = "Job title is required.";
    if (!formData.company.trim())
      newErrors.company = "Company / organization is required.";
    if (!formData.startDate) newErrors.startDate = "Start date is required.";

    if (!formData.isCurrent) {
      if (!formData.endDate) {
        newErrors.endDate = "End date is required unless currently working.";
      } else if (formData.startDate && formData.endDate < formData.startDate) {
        newErrors.endDate = "End date cannot be before start date.";
      }
    }

    if (formData.description.trim().length > DESCRIPTION_MAX) {
      newErrors.description = `Description must be ${DESCRIPTION_MAX} characters or less.`;
    }

    const order = Number(formData.displayOrder);
    if (
      String(formData.displayOrder).trim() === "" ||
      !Number.isInteger(order) ||
      order < 0
    ) {
      newErrors.displayOrder =
        "Display order must be 0 or a positive whole number.";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isSaving) return;

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    const payload = {
      type: formData.type,
      title: formData.title.trim(),
      company: formData.company.trim(),
      employmentType: formData.employmentType,
      location: formData.location.trim(),
      startDate: formData.startDate,
      endDate: formData.isCurrent ? "" : formData.endDate,
      isCurrent: formData.isCurrent,
      description: formData.description.trim(),
      responsibilities: formData.responsibilities
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean),
      technologies: formData.technologies
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
      displayOrder: Number(formData.displayOrder),
      status: formData.status,
    };

    onSubmit(payload);
  };

  const descriptionLength = formData.description.length;

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="type" className="block text-sm muted-text mb-2">
            Experience Type
          </label>
          <select
            id="type"
            name="type"
            value={formData.type}
            onChange={handleChange}
            className={inputClass(errors.type)}
          >
            <option value="">Select type</option>
            {EXPERIENCE_TYPES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          {errors.type && (
            <p className="text-red-400 text-sm mt-2">{errors.type}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="employmentType"
            className="block text-sm muted-text mb-2"
          >
            Employment Type (optional)
          </label>
          <select
            id="employmentType"
            name="employmentType"
            value={formData.employmentType}
            onChange={handleChange}
            className={inputClass(false)}
          >
            <option value="">Select employment type</option>
            {EMPLOYMENT_TYPES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="title" className="block text-sm muted-text mb-2">
            Job Title
          </label>
          <input
            id="title"
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className={inputClass(errors.title)}
          />
          {errors.title && (
            <p className="text-red-400 text-sm mt-2">{errors.title}</p>
          )}
        </div>

        <div>
          <label htmlFor="company" className="block text-sm muted-text mb-2">
            Company / Organization
          </label>
          <input
            id="company"
            type="text"
            name="company"
            value={formData.company}
            onChange={handleChange}
            className={inputClass(errors.company)}
          />
          {errors.company && (
            <p className="text-red-400 text-sm mt-2">{errors.company}</p>
          )}
        </div>

        <div>
          <label htmlFor="location" className="block text-sm muted-text mb-2">
            Location (optional)
          </label>
          <input
            id="location"
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            className={inputClass(false)}
          />
        </div>

        <div>
          <label
            htmlFor="displayOrder"
            className="block text-sm muted-text mb-2"
          >
            Display Order
          </label>
          <input
            id="displayOrder"
            type="number"
            min="0"
            name="displayOrder"
            value={formData.displayOrder}
            onChange={handleChange}
            className={inputClass(errors.displayOrder)}
          />
          {errors.displayOrder && (
            <p className="text-red-400 text-sm mt-2">{errors.displayOrder}</p>
          )}
        </div>

        <div>
          <label htmlFor="startDate" className="block text-sm muted-text mb-2">
            Start Date
          </label>
          <input
            id="startDate"
            type="date"
            name="startDate"
            value={formData.startDate}
            onChange={handleChange}
            className={inputClass(errors.startDate)}
          />
          {errors.startDate && (
            <p className="text-red-400 text-sm mt-2">{errors.startDate}</p>
          )}
        </div>

        <div>
          <label htmlFor="endDate" className="block text-sm muted-text mb-2">
            End Date
          </label>
          <input
            id="endDate"
            type="date"
            name="endDate"
            value={formData.endDate}
            onChange={handleChange}
            disabled={formData.isCurrent}
            className={`${inputClass(errors.endDate)} disabled:opacity-50 disabled:cursor-not-allowed`}
          />
          {errors.endDate && (
            <p className="text-red-400 text-sm mt-2">{errors.endDate}</p>
          )}
        </div>
      </div>

      <label
        htmlFor="isCurrent"
        className="flex items-center gap-3 main-text cursor-pointer"
      >
        <input
          id="isCurrent"
          type="checkbox"
          name="isCurrent"
          checked={formData.isCurrent}
          onChange={handleChange}
          className="h-4 w-4 accent-purple-600"
        />
        Currently working here
      </label>

      <div>
        <label htmlFor="description" className="block text-sm muted-text mb-2">
          Description (optional)
        </label>
        <textarea
          id="description"
          name="description"
          rows="4"
          maxLength={DESCRIPTION_MAX}
          value={formData.description}
          onChange={handleChange}
          className={`${inputClass(errors.description)} resize-none`}
        />
        <div className="flex justify-between gap-4 mt-2 text-sm">
          {errors.description ? (
            <p className="text-red-400">{errors.description}</p>
          ) : (
            <span />
          )}
          <p
            className={
              descriptionLength >= DESCRIPTION_MAX
                ? "text-yellow-400"
                : "muted-text"
            }
          >
            {descriptionLength} / {DESCRIPTION_MAX}
          </p>
        </div>
      </div>

      <div>
        <label
          htmlFor="responsibilities"
          className="block text-sm muted-text mb-2"
        >
          Responsibilities (one per line, optional)
        </label>
        <textarea
          id="responsibilities"
          name="responsibilities"
          rows="4"
          value={formData.responsibilities}
          onChange={handleChange}
          className={`${inputClass(false)} resize-none`}
        />
      </div>

      <div>
        <label htmlFor="technologies" className="block text-sm muted-text mb-2">
          Technologies (comma separated, optional)
        </label>
        <input
          id="technologies"
          type="text"
          name="technologies"
          value={formData.technologies}
          onChange={handleChange}
          className={inputClass(false)}
        />
      </div>

      <div className="max-w-xs">
        <label htmlFor="status" className="block text-sm muted-text mb-2">
          Status
        </label>
        <select
          id="status"
          name="status"
          value={formData.status}
          onChange={handleChange}
          className={inputClass(false)}
        >
          {EXPERIENCE_STATUSES.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={isSaving}
          className="px-6 py-3 rounded-lg bg-purple-600 hover:bg-purple-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold transition"
        >
          {isSaving ? "Saving..." : submitLabel}
        </button>

        <button
          type="button"
          onClick={onCancel}
          disabled={isSaving}
          className="px-6 py-3 rounded-lg border theme-border main-text hover:border-purple-500 disabled:opacity-60 transition"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default ExperienceForm;
