 // On writing npm run start , the cmd node index.js will run

require('dotenv').config()
const express = require('express');

const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/twitter',(req, res)=>{
    res.send('vidushidotcom')
})

app.get('/login', (req, res)=>{
    res.send('<h1>Login at our code </h1>')
})

app.get('/youtube', (req, res)=>{
    res.send('<h2>Youtube is opened</h2>')
})

//here, the port is coming from the .env file 
app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${process.env.PORT}`)
})