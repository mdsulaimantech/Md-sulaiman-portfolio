import { Link } from "react-router-dom";
import sayem from "../../../assets/images/sayem.png";
import Container from "../../common/Container";
import Flex from "../../common/Flex";
import Image from "../../common/Image";

const Hero = () => {
  return (
    <section
      className="relative overflow-hidden bg-(--portfolio-background) py-16 text-(--portfolio-text) sm:py-20 lg:min-h-[calc(100vh-104px)] lg:py-24"
      aria-labelledby="hero-title"
    >
      <div className="absolute -left-32 -top-32 h-64 w-64 rounded-full bg-(--portfolio-primary)/10 blur-3xl" />
      <div className="absolute -bottom-40 -right-28 h-72 w-72 rounded-full bg-(--portfolio-secondary)/10 blur-3xl" />

      <Container className="relative">
        <Flex className="flex-col items-center gap-12 lg:flex-row lg:justify-between lg:gap-16">
          <div className="max-w-2xl text-center lg:text-left">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.24em] text-(--portfolio-primary)">
              Professional Introduction
            </p>

            <h1
              id="hero-title"
              className="text-5xl font-bold leading-tight sm:text-6xl lg:text-7xl"
            >
              Sulaiman
            </h1>

            <p className="mt-4 text-xl font-semibold sm:text-2xl">
              <span className="bg-linear-to-r from-(--portfolio-primary) to-(--portfolio-secondary) bg-clip-text text-transparent">
                Full-Stack Developer
              </span>
            </p>

            <p className="mt-5 max-w-xl text-base leading-7 muted-text sm:text-lg">
              Turning Ideas Into Digital Experiences.
            </p>

            <p className="mt-4 max-w-xl text-base leading-7 muted-text">
              I build modern, maintainable web experiences with a focus on clean
              design, responsive usability, and reliable functionality.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
              <Link
                to="/projects"
                className="inline-flex min-h-12 items-center justify-center rounded-lg bg-(--portfolio-primary) px-6 py-3 font-semibold text-white shadow-lg shadow-(--portfolio-primary)/20 transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--portfolio-primary)"
              >
                View Projects
              </Link>

              <Link
                to="/contact"
                className="inline-flex min-h-12 items-center justify-center rounded-lg border border-(--portfolio-primary) bg-transparent px-6 py-3 font-semibold main-text transition-colors duration-200 hover:bg-(--portfolio-primary)/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--portfolio-primary)"
              >
                Contact Me
              </Link>
            </div>
          </div>

          <div className="relative flex w-full max-w-md justify-center lg:max-w-lg">
            <div className="absolute inset-8 rounded-full bg-linear-to-br from-(--portfolio-primary)/30 to-(--portfolio-accent)/20 blur-2xl" />
            <div className="relative w-full overflow-hidden rounded-3xl border border-(--portfolio-primary)/20 surface-bg p-4 shadow-2xl">
              <Image
                imgSrc={sayem}
                imgAlt="Sulaiman working on a laptop with code on the screen"
                className="h-auto w-full rounded-2xl"
                loading="eager"
              />
            </div>
          </div>
        </Flex>
      </Container>
    </section>
  );
};

export default Hero;
