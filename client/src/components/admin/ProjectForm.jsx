import { useState } from "react";

const DESCRIPTION_MAX = 1000;
const PROJECT_STATUSES = ["Published", "Draft"];
// ফাইলের নাম, যেমন "orebi.png" বা "images/orebi.png"
const IMAGE_FILE_PATTERN = /^[A-Za-z0-9_\-./]+$/;

const emptyForm = {
  title: "",
  category: "",
  description: "",
  technologies: "",
  features: "",
  github: "",
  live: "",
  image: "",
  status: "Draft",
  displayOrder: "0",
};

const toFormState = (project) => {
  if (!project) return emptyForm;

  return {
    title: project.title || "",
    category: project.category || "",
    description: project.description || "",
    technologies: (project.technologies || []).join(", "),
    features: (project.features || []).join("\n"),
    github: project.github || "",
    live: project.live || "",
    image: project.image || "",
    status: project.status || "Draft",
    displayOrder: String(project.displayOrder ?? 0),
  };
};

const isValidUrl = (value) => /^https?:\/\/.+/.test(value);

const inputClass = (hasError) =>
  `theme-input w-full rounded-lg px-4 py-3 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 ${
    hasError ? "border-red-500" : ""
  }`;

const ProjectForm = ({
  initialProject,
  onSubmit,
  onCancel,
  submitLabel,
  isSubmitting = false,
}) => {
  const [formData, setFormData] = useState(() => toFormState(initialProject));
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: "" });
  };

  const validate = () => {
    const newErrors = {};
    const description = formData.description.trim();
    const github = formData.github.trim();
    const live = formData.live.trim();
    const image = formData.image.trim();
    const order = Number(formData.displayOrder);

    if (!formData.title.trim()) newErrors.title = "Title is required.";
    if (!formData.category.trim()) newErrors.category = "Category is required.";

    if (!description) {
      newErrors.description = "Description is required.";
    } else if (description.length > DESCRIPTION_MAX) {
      newErrors.description = `Description must be ${DESCRIPTION_MAX} characters or less.`;
    }

    if (!formData.technologies.trim()) {
      newErrors.technologies = "Add at least one technology.";
    }

    if (github && !isValidUrl(github)) {
      newErrors.github = "GitHub link must start with http:// or https://";
    }

    if (live && !isValidUrl(live)) {
      newErrors.live = "Live link must start with http:// or https://";
    }

    if (image && !isValidUrl(image) && !IMAGE_FILE_PATTERN.test(image)) {
      newErrors.image = "Use a web link or a file name like orebi.png";
    }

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

    if (isSubmitting) return;

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    const payload = {
      title: formData.title.trim(),
      category: formData.category.trim(),
      description: formData.description.trim(),
      technologies: formData.technologies
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
      features: formData.features
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean),
      github: formData.github.trim(),
      live: formData.live.trim(),
      image: formData.image.trim(),
      status: formData.status,
      displayOrder: Number(formData.displayOrder),
    };

    onSubmit(payload);
  };

  const descriptionLength = formData.description.length;

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="title" className="block text-sm muted-text mb-2">
            Project Title
          </label>
          <input
            id="title"
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Project name"
            className={inputClass(errors.title)}
          />
          {errors.title && (
            <p className="text-red-400 text-sm mt-2">{errors.title}</p>
          )}
        </div>

        <div>
          <label htmlFor="category" className="block text-sm muted-text mb-2">
            Category
          </label>
          <input
            id="category"
            type="text"
            name="category"
            value={formData.category}
            onChange={handleChange}
            placeholder="e.g. Full-Stack Development"
            className={inputClass(errors.category)}
          />
          {errors.category && (
            <p className="text-red-400 text-sm mt-2">{errors.category}</p>
          )}
        </div>

        <div>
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
            {PROJECT_STATUSES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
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
      </div>

      <div>
        <label htmlFor="description" className="block text-sm muted-text mb-2">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          rows="4"
          maxLength={DESCRIPTION_MAX}
          value={formData.description}
          onChange={handleChange}
          placeholder="Short description of the project"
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
        <label htmlFor="technologies" className="block text-sm muted-text mb-2">
          Technologies (comma separated)
        </label>
        <input
          id="technologies"
          type="text"
          name="technologies"
          value={formData.technologies}
          onChange={handleChange}
          placeholder="React.js, Node.js, MongoDB"
          className={inputClass(errors.technologies)}
        />
        {errors.technologies && (
          <p className="text-red-400 text-sm mt-2">{errors.technologies}</p>
        )}
      </div>

      <div>
        <label htmlFor="features" className="block text-sm muted-text mb-2">
          Key Features (one per line)
        </label>
        <textarea
          id="features"
          name="features"
          rows="4"
          value={formData.features}
          onChange={handleChange}
          placeholder={"User Authentication\nProduct Management"}
          className={`${inputClass(false)} resize-none`}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="github" className="block text-sm muted-text mb-2">
            GitHub Link (optional)
          </label>
          <input
            id="github"
            type="text"
            name="github"
            value={formData.github}
            onChange={handleChange}
            placeholder="https://github.com/..."
            className={inputClass(errors.github)}
          />
          {errors.github && (
            <p className="text-red-400 text-sm mt-2">{errors.github}</p>
          )}
        </div>

        <div>
          <label htmlFor="live" className="block text-sm muted-text mb-2">
            Live Link (optional)
          </label>
          <input
            id="live"
            type="text"
            name="live"
            value={formData.live}
            onChange={handleChange}
            placeholder="https://..."
            className={inputClass(errors.live)}
          />
          {errors.live && (
            <p className="text-red-400 text-sm mt-2">{errors.live}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="image" className="block text-sm muted-text mb-2">
          Image (optional): web link or file name
        </label>
        <input
          id="image"
          type="text"
          name="image"
          value={formData.image}
          onChange={handleChange}
          placeholder="https://... or orebi.png"
          className={inputClass(errors.image)}
        />
        {errors.image && (
          <p className="text-red-400 text-sm mt-2">{errors.image}</p>
        )}
        <p className="muted-text text-sm mt-2">
          ছবি upload এর ধাপ আসলে এখানে file বেছে নেওয়া যাবে।
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={isSubmitting}
          className="px-6 py-3 rounded-lg bg-purple-600 hover:bg-purple-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold transition"
        >
          {isSubmitting ? "Saving..." : submitLabel}
        </button>

        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            disabled={isSubmitting}
            className="px-6 py-3 rounded-lg border theme-border main-text hover:border-purple-500 disabled:opacity-60 transition"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default ProjectForm;
