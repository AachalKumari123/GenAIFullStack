require("dotenv").config()
const connectToDB = require("./src/config/database")

const port = process.env.PORT || 3000

async function startServer() {
    try {
        const missingVariables = ["MONGO_URI", "JWT_SECRET"].filter(
            (name) => !process.env[name]
        )

        if (missingVariables.length) {
            throw new Error(`Missing required environment variable(s): ${missingVariables.join(", ")}. Add them to Backend/.env.`)
        }

        const app = require("./src/app")
        await connectToDB()

        app.listen(port, () => {
            console.log(`Server is running on port ${port}`)
        })
    }
    catch (err) {
        console.error("Failed to start server:", err.message)
        process.exit(1)
    }
}

startServer()
