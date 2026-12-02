const { apiResponse } = require("../utils/apiResponse");

exports.errorHandler = (err, req, res, next) => {
    if (res.headersSent) {
        return next(err);
    }

    let statusCode = err.statusCode || 500;
    let message = err.message || "Internal Server Error";

    // MongoDB Duplicate Key Error
    if (err.code === 11000) {
        statusCode = 409;

        const field = Object.keys(err.keyPattern || {})[0] || "value";

        message = `${field} already exists`;
    }

    // Mongoose Validation Error
    if (err.name === "ValidationError") {
        statusCode = 400;

        message = Object.values(err.errors)
            .map((item) => item.message)
            .join(", ");
    }

    // Invalid MongoDB id
    if (err.name === "CastError") {
        statusCode = 400;
        message = "Invalid id";
    }

    // Broken JSON sent by the client
    if (err.type === "entity.parse.failed") {
        statusCode = 400;
        message = "Invalid JSON body";
    }

    // Body bigger than the limit set in app.js
    if (err.type === "entity.too.large") {
        statusCode = 413;
        message = "Request body is too large";
    }

    // Unexpected server errors: log them, hide details in production
    if (statusCode === 500) {
        console.error(err);

        if (process.env.NODE_ENV === "production") {
            message = "Internal Server Error";
        }
    }

    return apiResponse(res, statusCode, message);
};