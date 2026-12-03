import { Link } from "react-router-dom";
import Container from "../common/Container";
import Flex from "../common/Flex";

const Footer = () => {
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Projects", path: "/projects" },
    { name: "Contact", path: "/contact" },
  ];

  const socialLinks = [
    {
      name: "GitHub",
      href: "https://github.com/mdsulaimantech",
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/md-sulaiman-581359330/",
    },
    {
      name: "Gmail",
      href: "https://mail.google.com/mail/?view=cm&fs=1&to=md.sulaiman.tech@gmail.com",
    },
  ];

  return (
    <footer className="surface-bg border-t theme-border pt-16 pb-6 main-text">
      <Container>
        <Flex className="flex-col md:flex-row justify-between gap-10">
          {/* Brand */}
          <div className="max-w-sm">
            <Link to="/" className="text-3xl font-bold main-text">
              Md Sulaiman<span className="text-purple-500">.</span>
            </Link>

            <p className="mt-4 muted-text leading-7">
              A Full-Stack Developer building modern, responsive and scalable web applications.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-5 main-text">Quick Links</h3>

            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="muted-text hover:text-purple-400 transition duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-lg font-semibold mb-5 main-text">Connect With Me</h3>

            <div className="flex flex-col gap-3">
              {socialLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="muted-text hover:text-purple-400 transition"
                >
                  {item.name}
                </a>
              ))}
            </div>
          </div>
        </Flex>

        {/* Copyright */}
        <div className="border-t theme-border mt-12 pt-6">
          <p className="text-center text-sm muted-text">
            © {new Date().getFullYear()} Md Sulaiman. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;