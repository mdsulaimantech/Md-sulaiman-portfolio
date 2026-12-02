import Container from "../components/common/Container";
import ProjectGrid from "../components/projects/ProjectGrid";
import { projects } from "../config/projects";

const Projects = () => {
  return (
    <section className="relative overflow-hidden page-bg py-20 md:py-28">
      {/* Background Effects */}
      <div className="absolute -top-32 left-0 h-72 w-72 rounded-full bg-purple-600/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-blue-600/10 blur-[120px] pointer-events-none" />

      <Container>
        {/* Page Heading */}
        <div className="relative text-center mb-16">
          <p className="text-purple-400 font-semibold tracking-widest uppercase mb-3">
            My Work
          </p>

          <h1 className="text-4xl md:text-5xl font-bold main-text">
            My <span className="text-purple-500">Projects</span>
          </h1>

          <p className="muted-text mt-4 max-w-2xl mx-auto leading-7">
            Explore some of my development projects where I combine modern
            technologies, creative ideas and practical solutions to build
            responsive web applications.
          </p>
        </div>

        {/* Projects Grid */}
        <ProjectGrid projects={projects} />
      </Container>
    </section>
  );
};

export default Projects;
