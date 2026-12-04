import { useEffect, useState } from "react";
import Container from "../components/common/Container";
import Flex from "../components/common/Flex";
import ContactForm from "../components/sections/contact/ContactForm";
import settingsService from "../services/settingsService";

const AVAILABLE = "Available for Work";

const stripProtocol = (url) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

const buildContactInfo = (settings) => {
  const items = [];
  const email = settings?.contact?.email;
  const github = settings?.social?.github;
  const linkedin = settings?.social?.linkedin;

  if (email) {
    items.push({
      title: "Email Me",
      value: email,
      link: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`,
      icon: "✉",
    });
  }

  if (github) {
    items.push({ title: "GitHub", value: stripProtocol(github), link: github, icon: "⌘" });
  }

  if (linkedin) {
    items.push({ title: "LinkedIn", value: stripProtocol(linkedin), link: linkedin, icon: "in" });
  }

  return items;
};

const Contact = () => {
  const [settings, setSettings] = useState(null);

  useEffect(() => {
    let isActive = true;

    settingsService()
      .getPublicSettings()
      .then((result) => {
        if (isActive) setSettings(result);
      })
      .catch(() => {
        // লোড না হলে settings ছাড়াই চলে; ফর্মের নিরাপত্তা backend-এ আছে
      });

    return () => {
      isActive = false;
    };
  }, []);

  const contactInfo = buildContactInfo(settings);
  const availability = settings?.profile?.availability;
  const isFormEnabled = settings?.contact?.contactFormEnabled !== false;
  const contactEmail = settings?.contact?.email;

  return (
    <section className="relative overflow-hidden page-bg py-20 md:py-28">
      {/* Background Effects */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />

      <Container>
        {/* Heading */}
        <div className="relative text-center mb-16">
          <span className="inline-block text-purple-400 text-sm font-semibold tracking-[4px] uppercase mb-4">
            Get In Touch
          </span>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold main-text mb-6">
            Let's Work{" "}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-purple-400 to-blue-500">
              Together
            </span>
          </h1>

          <p className="muted-text max-w-2xl mx-auto leading-8 text-base md:text-lg">
            Have a project in mind or looking for a developer? Let's connect and
            turn your ideas into something amazing.
          </p>
        </div>

        {/* Contact Content */}
        <Flex className="relative flex-col lg:flex-row gap-10 items-stretch">
          {/* Left Side */}
          <div className="w-full lg:w-5/12">
            <div className="mb-10">
              <h2 className="text-2xl md:text-3xl font-bold main-text mb-5">
                Let's Start a{" "}
                <span className="text-purple-400">Conversation</span>
              </h2>

              <p className="muted-text leading-8">
                I'm always interested in hearing about new opportunities,
                creative ideas, and exciting projects. Feel free to reach out.
              </p>
            </div>

            {/* Contact Cards */}
            <div className="space-y-5">
              {contactInfo.map((item) => (
                <a
                  key={item.title}
                  href={item.link}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-5 p-5 rounded-2xl surface-bg border theme-border hover:border-purple-500/60 transition duration-300"
                >
                  <div className="w-12 h-12 shrink-0 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center text-xl font-bold group-hover:bg-purple-600 group-hover:text-white transition duration-300">
                    {item.icon}
                  </div>

                  <div className="min-w-0">
                    <h3 className="font-semibold main-text mb-1">
                      {item.title}
                    </h3>

                    <p className="text-sm muted-text group-hover:text-purple-400 transition break-all">
                      {item.value}
                    </p>
                  </div>

                  <span className="ml-auto muted-text group-hover:text-purple-400 transition">
                    ↗
                  </span>
                </a>
              ))}
            </div>

            {/* Availability */}
            {availability && (
              <div className="mt-8 flex items-center gap-3">
                <span className="relative flex h-3 w-3">
                  {availability === AVAILABLE && (
                    <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-50 animate-ping" />
                  )}
                  <span
                    className={`relative inline-flex h-3 w-3 rounded-full ${
                      availability === AVAILABLE ? "bg-green-500" : "bg-gray-500"
                    }`}
                  />
                </span>

                <p className="muted-text text-sm">
                  {availability === AVAILABLE
                    ? "Open to discussing new opportunities"
                    : "Not taking new projects right now"}
                </p>
              </div>
            )}
          </div>

          {/* Right Side - Form */}
          <div className="w-full lg:w-7/12">
            <div className="h-full surface-bg border theme-border rounded-3xl p-6 md:p-10 shadow-2xl">
              <div className="mb-8">
                <h2 className="text-2xl font-bold main-text mb-3">
                  Send Me a Message
                </h2>

                <p className="muted-text text-sm">
                  Fill out the form below and let's talk about your project.
                </p>
              </div>

              {isFormEnabled ? (
                <ContactForm />
              ) : (
                <div className="text-center py-10">
                  <p className="main-text font-semibold mb-3">
                    Messages are not being accepted right now.
                  </p>

                  {contactEmail && (
                    <p className="muted-text text-sm">
                      You can still reach me at{" "}
                      <a href={`mailto:${contactEmail}`} className="text-purple-400 hover:underline">
                        {contactEmail}
                      </a>
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        </Flex>
      </Container>
    </section>
  );
};

export default Contact;