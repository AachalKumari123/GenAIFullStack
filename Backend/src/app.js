const express = require("express")
const cookieParser = require("cookie-parser")
const cors = require("cors")

const app = express()
const allowedOrigins = [
    "http://localhost:5173",
    "https://celebrated-blancmange-f7432b.netlify.app",
    process.env.FRONTEND_URL
].filter(Boolean)

app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin(origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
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

    const statusCode = err.statusCode || (err.code === "LIMIT_FILE_SIZE" ? 400 : 500)
    const message = statusCode === 500 ? "Unable to generate the interview report. Check the backend terminal for details." : err.message

    res.status(statusCode).json({ message })
})



module.exports = app
