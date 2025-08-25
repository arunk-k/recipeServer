require('dotenv').config()

const express = require('express')
const cors = require('cors')
require('./connection/dbconnect')
const router = require('./routes/routes')

const server = express()

server.use(cors())
server.use(express.json())
server.use(router)


const PORT = process.env.PORT

server.listen(PORT, () => console.log("Server Running at port ", PORT))