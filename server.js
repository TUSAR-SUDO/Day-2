const express = require("express")
const app = express()
app.get('/',(req,res)=>{
    res.send("hello world")
})
app.get('/about',function(req,res){
    res.send("Thid is about page")
})
app.get('/home',function(req,res){
    res.send("Thid is Home page")
})
app.listen(3000)