const path = require("path")

module.exports = {
    // Store the browser downloaded during a cloud build inside the app directory.
    cacheDirectory: path.join(__dirname, ".cache", "puppeteer")
}
