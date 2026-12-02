import { Link } from "react-router-dom";
import Flex from "../common/Flex";

const ProjectCard = ({ project }) => {
  return (
    <div className="group rounded-2xl border theme-border surface-bg overflow-hidden transition duration-300 hover:border-purple-500/60 hover:-translate-y-2">
      {/* Project Visual */}
      <div className="relative h-52 flex items-center justify-center bg-linear-to-br from-purple-600/20 to-blue-600/20 overflow-hidden">
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.title} preview`}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        ) : (
          <>
            <div className="absolute inset-0 bg-purple-500/5 group-hover:bg-purple-500/10 transition duration-300" />

            <div className="relative text-6xl font-bold text-purple-400/80 group-hover:scale-110 transition duration-300">
              {project.title.charAt(0)}
            </div>
          </>
        )}
      </div>

      {/* Project Content */}
      <div className="p-6">
        <Flex className="items-center justify-between gap-3 mb-4">
          <h2 className="text-xl font-bold main-text">{project.title}</h2>

          <span className="text-xs text-purple-400 bg-purple-500/10 px-3 py-1 rounded-full">
            {project.category}
          </span>
        </Flex>

        <p className="muted-text leading-7 text-sm mb-5">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="text-xs font-medium px-3 py-1.5 rounded-lg bg-purple-500/10 text-purple-400"
            >
              {technology}
            </span>
          ))}
        </div>

        {/* Links */}
        <Flex className="flex-wrap gap-3">
          <Link
            to={`/projectDetails/${project.id}`}
            className="px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium transition"
          >
            View Details
          </Link>

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-lg border theme-border main-text text-sm font-medium hover:border-purple-500 hover:text-purple-400 transition"
            >
              GitHub ↗
            </a>
          )}

          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-lg border theme-border main-text text-sm font-medium hover:border-purple-500 hover:text-purple-400 transition"
            >
              Live Demo ↗
            </a>
          )}
        </Flex>
      </div>
    </div>
  );
};

export default ProjectCard;
