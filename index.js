require('dotenv').config()
// this configure the .env file to the application, the data inside the .env file will be accessible throughout the application via process global object


require('./dbConfig')
const express = require('express')
const cors = require('cors')
const router = require('./routes')


const server = new express()

// middleware to allow resourse sharing b/w different origins
server.use(cors())

// middleware to parse json , provided by express
server.use(express.json())

// This is a built-in middleware function in Express. It serves static files and is based on serve-static
server.use('/uploads',express.static('./uploads'))

server.use(router)



const Port = 3000


server.listen(Port,()=>{
    console.log('server is listening to ',Port)
})


// JSON.
// res.json()
// express.json

// 
