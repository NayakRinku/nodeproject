require('dotenv').config();
const express=require('express')
const app=express()

const port =3000;

app.get('/',(req,res)=>{
    res.send('Hello Rinku from express course')
})

app.get('/rinku',(req,res)=>{

    res.send('This is  Rinks accont')
})

app.listen(process.env.PORT,()=>{

    console.log(` This is app listening port is ${process.env.PORT}`)
})