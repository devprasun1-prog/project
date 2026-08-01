require("dotenv").config()
const app = require("./src/app")
const connectToDB = require("./config/database")

connectToDB().catch((err) => {
    console.error("Database startup failed:", err.message)
})

app.listen(3000, () => {
    console.log("server is running on port 3000")
})