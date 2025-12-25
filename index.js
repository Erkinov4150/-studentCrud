const express = require('express')
const app = express()
const uuid = require("uuid")
const dotenv = require("dotenv")
const path = require("path")

dotenv.config()
const PORT = process.env.PORT || 3000

app.use(express.json())

// Router ni ulash
app.use("/students", require("../Routers/studentRouter"))

app.listen(PORT, () => {
    console.log(`Server is running port ${PORT}`);

})
