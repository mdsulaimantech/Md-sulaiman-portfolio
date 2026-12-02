import { useState } from "react";

const emptyForm = {
  title: "",
  category: "",
  description: "",
  technologies: "",
  features: "",
  github: "",
  live: "",
  image: "",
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
  };
};

const isValidUrl = (value) => /^https?:\/\/.+/.test(value);

const inputClass = (hasError) =>
  `theme-input w-full rounded-lg px-4 py-3 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 ${
    hasError ? "border-red-500" : ""
  }`;

const ProjectForm = ({ initialProject, onSubmit, submitLabel, isSubmitting }) => {
  const [formData, setFormData] = useState(() => toFormState(initialProject));
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: "" });
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.title.trim()) newErrors.title = "Title is required.";
    if (!formData.category.trim()) newErrors.category = "Category is required.";
    if (!formData.description.trim()) newErrors.description = "Description is required.";
    if (!formData.technologies.trim()) newErrors.technologies = "Add at least one technology.";

    if (formData.github.trim() && !isValidUrl(formData.github.trim())) {
      newErrors.github = "GitHub link must start with http:// or https://";
    }

    if (formData.live.trim() && !isValidUrl(formData.live.trim())) {
      newErrors.live = "Live link must start with http:// or https://";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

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
    };

    onSubmit(payload);
  };

  const fields = [
    { name: "title", label: "Project Title", placeholder: "Project name" },
    { name: "category", label: "Category", placeholder: "e.g. Full-Stack Development" },
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {fields.map((field) => (
          <div key={field.name}>
            <label htmlFor={field.name} className="block text-sm muted-text mb-2">
              {field.label}
            </label>
            <input
              id={field.name}
              type="text"
              name={field.name}
              value={formData[field.name]}
              onChange={handleChange}
              placeholder={field.placeholder}
              className={inputClass(errors[field.name])}
            />
            {errors[field.name] && (
              <p className="text-red-400 text-sm mt-2">{errors[field.name]}</p>
            )}
          </div>
        ))}
      </div>

      <div>
        <label htmlFor="description" className="block text-sm muted-text mb-2">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          rows="4"
          value={formData.description}
          onChange={handleChange}
          placeholder="Short description of the project"
          className={`${inputClass(errors.description)} resize-none`}
        />
        {errors.description && (
          <p className="text-red-400 text-sm mt-2">{errors.description}</p>
        )}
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
          {errors.github && <p className="text-red-400 text-sm mt-2">{errors.github}</p>}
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
          {errors.live && <p className="text-red-400 text-sm mt-2">{errors.live}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="image" className="block text-sm muted-text mb-2">
          Image Path (optional)
        </label>
        <input
          id="image"
          type="text"
          name="image"
          value={formData.image}
          onChange={handleChange}
          placeholder="e.g. orebi.svg"
          className={inputClass(false)}
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="px-6 py-3 rounded-lg bg-purple-600 hover:bg-purple-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold transition"
      >
        {isSubmitting ? "Saving..." : submitLabel}
      </button>
    </form>
  );
};

export default ProjectForm;