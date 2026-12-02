exports.apiResponse = (res, statusCode, message, data = null) => {
    return res.status(statusCode).json({
        message,
        data,
        success: statusCode < 400,
        timestamp: new Date().toISOString(),
    });
};