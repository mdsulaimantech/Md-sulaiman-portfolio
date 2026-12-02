const { default: mongoose } = require("mongoose");

const dbConfig =async () => {
    try {
       await mongoose.connect(process.env.DB_URL)
        console.log("MongoDB connection successfully")
    } catch (error) {
        console.log(error.message || "MongoDB connection failed")
    }
}

module.exports = dbConfig;