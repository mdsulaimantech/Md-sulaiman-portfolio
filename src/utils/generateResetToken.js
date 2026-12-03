const crypto = require("crypto");

// একটা random token: এটাই email-এ যাবে, database-এ যাবে না
exports.generateResetToken = () => {
    const token = crypto.randomBytes(32).toString("hex"); // ৬৪ অক্ষর
    const hash = crypto.createHash("sha256").update(token).digest("hex");

    return { token, hash };
};

// Link থেকে আসা token-কে একই ভাবে hash করে database-এর সাথে মেলানো হয়
exports.hashResetToken = (token) => {
    return crypto.createHash("sha256").update(token).digest("hex");
};