import Container from "../components/common/Container";
import Flex from "../components/common/Flex";
import JourneyPreview from "../components/sections/home/JourneyPreview";
import sayem from "../assets/images/sayem.png";

const About = () => {
  return (
    <section className="relative overflow-hidden page-bg py-20 md:py-28">
      <Container>
        {/* Section Heading */}
        <div className="text-center mb-16">
          <p className="text-purple-400 font-semibold tracking-widest uppercase mb-3">
            Get To Know Me
          </p>

          <h1 className="text-4xl md:text-5xl font-bold main-text">
            About <span className="text-purple-500">Me</span>
          </h1>

          <p className="muted-text mt-4 max-w-2xl mx-auto">
            A Full-Stack Developer building modern, scalable and user-friendly
            web applications.
          </p>
        </div>

        {/* About Content */}
        <Flex className="flex-col lg:flex-row items-center gap-10 lg:gap-12">
          {/* Profile Side */}
          <div className="w-full lg:w-1/2">
            <div className="rounded-2xl border border-purple-500/30 surface-bg p-6 md:p-10 text-center">
              <div className="w-full max-w-[18rem] sm:max-w-88 aspect-square mx-auto rounded-full overflow-hidden border-4 border-purple-500 shadow-lg">
                <img
                  src={sayem}
                  alt="Md. Sulaiman"
                  className="w-full h-full object-cover"
                  loading="eager"
                />
              </div>

              <h2 className="text-2xl font-bold mt-6 main-text">
                Md. Sulaiman
              </h2>

              <p className="text-purple-400 mt-3 text-lg md:text-xl font-semibold">
                Full-Stack Developer
              </p>
            </div>
          </div>

          {/* About Text */}
          <div className="w-full lg:w-1/2">
            <h2 className="text-2xl md:text-3xl font-bold mb-6 main-text">
              Who Am I?
            </h2>

            <p className="muted-text leading-7 mb-5">
              I am a Full-Stack Developer who builds modern, responsive web
              applications. On the frontend, I work with React.js, Next.js,
              TypeScript, and Tailwind CSS to create clean and interactive
              interfaces. On the backend, I use Node.js, Express.js, MongoDB,
              and Mongoose to build reliable APIs and data-driven features.
            </p>

            <p className="muted-text leading-7 mb-5">
              I focus on writing clean, maintainable code: reusable components,
              RESTful APIs, authentication and authorization, and well-organized
              database design. I care about performance, security, and a smooth
              user experience, and I aim for solutions that are easy to maintain
              and extend.
            </p>

            <p className="muted-text leading-7">
              I am currently expanding my knowledge of System Design and Docker.
              My goal is to grow as a developer and contribute to meaningful
              projects while keeping every project clear and reliable.
            </p>
          </div>
        </Flex>

        {/* Education & Training */}
        <div className="mt-20">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-10 main-text">
            Education & <span className="text-purple-500">Training</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Education */}
            <div className="p-7 rounded-xl border theme-border surface-bg hover:border-purple-500 transition duration-300">
              <p className="text-purple-400 font-medium mb-3">Education</p>

              <h3 className="text-xl font-bold mb-3 main-text">
                Govt. Graphics Arts Institute
              </h3>

              <p className="muted-text">Currently pursuing my studies.</p>

              <p className="text-purple-400 mt-4 font-medium">
                4th Semester Running
              </p>
            </div>

            {/* Training */}
            <div className="p-7 rounded-xl border theme-border surface-bg hover:border-purple-500 transition duration-300">
              <p className="text-purple-400 font-medium mb-3">
                Professional Training
              </p>

              <h3 className="text-xl font-bold mb-3 main-text">
                Creative IT Institute
              </h3>

              <p className="muted-text">Full Stack Web Development Training</p>

              <p className="text-purple-400 mt-4 font-medium">
                Training Completed
              </p>
            </div>
          </div>
        </div>

        {/* Development Journey */}
        <div className="mt-20">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-12 main-text">
            My <span className="text-purple-500">Journey</span>
          </h2>

          <JourneyPreview />
        </div>

        {/* GitHub */}
        <div className="mt-20">
          <div className="rounded-2xl border theme-border surface-bg p-6 md:p-8 text-center hover:border-purple-500 transition duration-300">
            <p className="text-purple-400 font-medium mb-3">GitHub</p>

            <h2 className="text-xl md:text-2xl font-bold mb-4 main-text">
              Check out my code
            </h2>

            <a
              href="https://github.com/mdsulaimantech"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-lg bg-purple-600 hover:bg-purple-700 px-6 py-3 font-semibold text-white transition"
            >
              Visit GitHub Profile ↗
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default About;
