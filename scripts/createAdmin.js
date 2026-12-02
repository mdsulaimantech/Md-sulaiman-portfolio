require("dotenv").config();
const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const Admin = require("../src/model/Admin");

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Reads a line from the terminal and shows * for every typed character
const askHidden = (question) =>
    new Promise((resolve, reject) => {
        if (!process.stdin.isTTY) {
            return reject(new Error("Run this script in an interactive terminal."));
        }

        process.stdout.write(question);

        let value = "";

        const cleanup = () => {
            process.stdin.setRawMode(false);
            process.stdin.pause();
            process.stdin.removeListener("data", onData);
        };

        const onData = (chunk) => {
            for (const char of chunk) {
                if (char === "\r" || char === "\n") {
                    cleanup();
                    process.stdout.write("\n");
                    return resolve(value);
                }

                if (char === "\u0003") {
                    cleanup();
                    process.stdout.write("\n");
                    return reject(new Error("Cancelled."));
                }

                if (char === "\u007f" || char === "\b") {
                    if (value.length > 0) {
                        value = value.slice(0, -1);
                        process.stdout.write("\b \b");
                    }
                    continue;
                }

                value += char;
                process.stdout.write("*");
            }
        };

        process.stdin.setEncoding("utf8");
        process.stdin.setRawMode(true);
        process.stdin.resume();
        process.stdin.on("data", onData);
    });

const validatePassword = (password) => {
    if (password.length < 8) {
        return "Password must be at least 8 characters.";
    }

    if (!/[a-z]/.test(password) || !/[A-Z]/.test(password) || !/\d/.test(password)) {
        return "Password needs an uppercase letter, a lowercase letter and a number.";
    }

    return null;
};

const main = async () => {
    console.log("Create first admin");

    const name = (process.env.ADMIN_NAME || "").trim();
    const email = (process.env.ADMIN_EMAIL || "").trim().toLowerCase();

    if (!process.env.DB_URL) {
        throw new Error("DB_URL is missing in .env");
    }

    if (name.length < 3) {
        throw new Error("ADMIN_NAME is missing or too short in .env");
    }

    if (!EMAIL_PATTERN.test(email)) {
        throw new Error("ADMIN_EMAIL is missing or not a valid email in .env");
    }

    await mongoose.connect(process.env.DB_URL);
    console.log("Database connected.");

    const adminCount = await Admin.countDocuments();

    if (adminCount > 0) {
        console.log("An admin already exists. This script only creates the first admin.");
        return;
    }

    const password = await askHidden("Choose a password: ");
    const problem = validatePassword(password);

    if (problem) {
        throw new Error(problem);
    }

    const confirmPassword = await askHidden("Confirm password: ");

    if (confirmPassword !== password) {
        throw new Error("Passwords do not match.");
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    await Admin.create({ name, email, password: hashedPassword });

    console.log(`Admin created: ${email}`);
};

main()
    .catch((error) => {
        console.error(`Failed: ${error.message}`);
        process.exitCode = 1;
    })
    .finally(async () => {
        await mongoose.disconnect();
    });