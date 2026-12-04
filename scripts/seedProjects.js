const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "..", ".env") });

const mongoose = require("mongoose");
const dbConfig = require("../src/config/db");
const Project = require("../src/model/Project");

// config/projects.js থেকে নেওয়া। ছবি এখানে খালি: local upload পরে admin থেকে দেওয়া হবে
const seedProjects = [
  {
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
    image: "",
    status: "Published",
    displayOrder: 0,
  },
  {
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
    status: "Published",
    displayOrder: 1,
  },
];

const run = async () => {
  await dbConfig();

  if (mongoose.connection.readyState !== 1) {
    console.log("Database is not connected. Seed stopped.");
    process.exit(1);
  }

  // দুবার চালালে ডুপ্লিকেট হবে না
  const existing = await Project.countDocuments();

  if (existing > 0) {
    console.log(`Seed skipped: ${existing} project(s) already exist.`);
    await mongoose.disconnect();
    return;
  }

  const created = await Project.insertMany(seedProjects);

  console.log(`Seeded ${created.length} projects.`);
  await mongoose.disconnect();
};

run().catch(async (error) => {
  console.error("Seed failed:", error.message);
  await mongoose.disconnect();
  process.exit(1);
});
