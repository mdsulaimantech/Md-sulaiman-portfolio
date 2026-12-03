// Single source of truth for all project information.
// Only verified information is included here.

import orebiImage from "../assets/images/orebi.svg";

export const projects = [
  {
    id: "1",
    title: "OREBI E-Commerce",
    category: "Full-Stack Development",
    description: "Full-stack e-commerce application.",
    technologies: [
      "React.js",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
    ],
    features: [
      "User Authentication & Authorization",
      "Product Management",
      "Shopping Cart & Wishlist",
      "Order Management",
      "Responsive User Interface",
    ],
    github: "https://github.com/mdsulaimantech/orebi-eco",
    live: "",
    image: orebiImage,
  },
  {
    id: "2",
    title: "Job Application",
    category: "Full-Stack Development",
    description: "Job application management web application.",
    technologies: [
      "React.js",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],
    features: [
      "User Registration & Login",
      "Job Listing Management",
      "Job Application System",
      "Database Management",
    ],
    github: "",
    live: "",
    image: "",
  },
];
