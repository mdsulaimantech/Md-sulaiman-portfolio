import { Link } from "react-router-dom";
import Container from "../../common/Container";
import Flex from "../../common/Flex";

const AboutPreview = () => {
  return (
    <section
      className="surface-bg py-16 main-text sm:py-20 lg:py-24"
      aria-labelledby="about-preview-title"
    >
      <Container>
        <Flex className="flex-col gap-10 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
          <div className="max-w-xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-(--portfolio-primary)">
              About Me
            </p>

            <h2
              id="about-preview-title"
              className="text-3xl font-bold leading-tight sm:text-4xl"
            >
              Building complete web experiences
            </h2>

            <p className="mt-5 text-base leading-7 muted-text sm:text-lg">
              I am Sulaiman, a Full-Stack Developer focused on building modern,
              maintainable, and responsive digital experiences. I combine
              thoughtful interface design with practical functionality to turn
              ideas into working web applications.
            </p>

            <Link
              to="/about"
              className="mt-7 inline-flex min-h-12 items-center justify-center rounded-lg border border-(--portfolio-primary) px-6 py-3 font-semibold text-(--portfolio-primary) transition-colors duration-200 hover:bg-(--portfolio-primary) hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--portfolio-primary)"
            >
              Learn More
            </Link>
          </div>

          <div className="grid w-full max-w-xl grid-cols-2 gap-4">
            {["React", "Node.js", "Express.js", "MongoDB"].map((technology) => (
              <div
                key={technology}
                className="rounded-xl border border-(--portfolio-primary)/15 surface-bg px-5 py-6 text-center shadow-sm"
              >
                <span className="font-semibold main-text">{technology}</span>
              </div>
            ))}
          </div>
        </Flex>
      </Container>
    </section>
  );
};

export default AboutPreview;
