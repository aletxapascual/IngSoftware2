const express = require('express')
const dotenv=require('dotenv').config()
const port=process.env.PORT || 5000
const cors=require('cors')


const app=express()

app.use(cors())

app.use(express.json())
app.use(express.urlencoded({extended:false}))

app.use('/api/tareas',require('./routes/tareasRoutes'))

app.listen(port,()=>console.log(`Servido iniciado en el puerto ${port}`))


