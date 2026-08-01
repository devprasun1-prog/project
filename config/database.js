const mongoose = require("mongoose")

async function connectToDB() {
    try {
        if (!process.env.MONGO_URI) {
            console.log("No MONGO_URI set, skipping database connection")
            return
        }

        await mongoose.connect(process.env.MONGO_URI)
        console.log("Connected to Database")
    } catch (err) {
        console.error("Database connection error:", err.message)
    }
}

module.exports = connectToDB