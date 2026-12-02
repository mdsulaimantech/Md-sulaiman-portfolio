const { apiResponse } = require("../utils/apiResponse");

exports.notFound = (req, res) => {
    return apiResponse(res, 404, `Route not found: ${req.method} ${req.originalUrl}`);
};