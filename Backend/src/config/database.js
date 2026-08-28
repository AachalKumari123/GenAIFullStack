const mongoose = require("mongoose")

async function connectToDB() {
    const mongoUri = process.env.MONGO_URI

    if (!mongoUri) {
        throw new Error("MONGO_URI is missing. Add it to Backend/.env before starting the server.")
    }

    await mongoose.connect(mongoUri)
    console.log("Connected to Database")
}

module.exports = connectToDB
