import { useParams, Link } from "react-router-dom";
import Container from "../components/common/Container";
import { projects } from "../config/projects";

const ProjectDetails = () => {
  const { id } = useParams();

  const project = projects.find((item) => item.id === id);

  if (!project) {
    return (
      <section className="min-h-screen page-bg py-24">
        <Container>
          <div className="min-h-[60vh] flex flex-col items-center justify-center text-center">
            <h2 className="text-3xl font-bold main-text mb-4">
              Project Not Found
            </h2>

            <Link
              to="/projects"
              className="text-purple-400 hover:text-blue-400 transition-colors"
            >
              Back to Projects
            </Link>
          </div>
        </Container>
      </section>
    );
  }

  const hasLinks = project.github || project.live;

  return (
    <section className="min-h-screen page-bg py-24">
      <Container>
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 muted-text hover:text-purple-400 transition-colors mb-10"
        >
          ← Back to Projects
        </Link>

        <div className="max-w-4xl">
          <p className="text-purple-400 font-medium mb-4">{project.category}</p>

          <h1 className="text-4xl md:text-6xl font-bold main-text mb-6">
            {project.title}
          </h1>

          <p className="muted-text text-lg leading-9 mb-12">
            {project.description}
          </p>

          <div className="mb-12">
            <h2 className="text-2xl font-semibold main-text mb-6">
              Technologies Used
            </h2>

            <div className="flex flex-wrap gap-3">
              {project.technologies.map((technology) => (
                <span
                  key={technology}
                  className="px-4 py-2 rounded-lg surface-bg border theme-border main-text"
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>

          {project.features && project.features.length > 0 && (
            <div className="mb-12">
              <h2 className="text-2xl font-semibold main-text mb-6">
                Key Features
              </h2>

              <ul className="space-y-4">
                {project.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-3 muted-text"
                  >
                    <span className="text-purple-400">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {hasLinks && (
            <div className="flex flex-wrap gap-4">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-lg bg-purple-600 hover:bg-purple-700 text-white transition-colors"
                >
                  GitHub Repository
                </a>
              )}

              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-lg border border-purple-500 main-text hover:bg-purple-500/10 transition-colors"
                >
                  Live Preview
                </a>
              )}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
};

export default ProjectDetails;
