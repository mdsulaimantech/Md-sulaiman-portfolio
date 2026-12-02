require("dotenv").config();
const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const dbConfig = require("./config/db");
const app = express();
dbConfig();
const router = require("./router");
const { generalLimiter } = require("./middleware/rateLimiter");
const { notFound } = require("./middleware/notFound");
const { errorHandler } = require("./middleware/errorHandler");

app.use(helmet());
app.use(
    cors({
        origin: process.env.CLIENT_URL || "http://localhost:5173",
        credentials: true,
    })
);
app.use(generalLimiter);
app.use(express.json({ limit: "50kb" }));
app.use(cookieParser());
app.use(router);
app.use(notFound);
app.use(errorHandler);

module.exports = app;