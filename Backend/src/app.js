const express = require("express")
const cookieParser = require("cookie-parser")
const cors = require("cors")

const app = express()
const frontendUrl = process.env.FRONTEND_URL || "https://stately-longma-120a47.netlify.app"
const allowedOrigins = [
    "http://localhost:5173",
    frontendUrl
].filter(Boolean)

const frontendHost = new URL(frontendUrl).hostname
const netlifyPreviewPattern = frontendHost.endsWith(".netlify.app")
    ? new RegExp(`^https://[a-z0-9-]+--${frontendHost.replaceAll(".", "\\.")}$`)
    : null

app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin(origin, callback) {
        if (!origin || allowedOrigins.includes(origin) || netlifyPreviewPattern?.test(origin)) {
            return callback(null, true)
        }

        return callback(new Error(`Origin ${origin} is not allowed by CORS.`))
    },
    credentials: true
}))

/* require all the routes here */
const authRouter = require("./routes/auth.routes")
const interviewRouter = require("./routes/interview.routes")


/* using all the routes here */
app.use("/api/auth", authRouter)
app.use("/api/interview", interviewRouter)

app.use((err, req, res, next) => {
    console.error(err)

    const statusCode = err.statusCode || err.status || (err.code === "LIMIT_FILE_SIZE" ? 400 : 500)
    const message = statusCode === 500
        ? "Unable to complete this request. Check the Render backend logs for the detailed error."
        : err.message

    res.status(statusCode).json({ message })
})



module.exports = app
