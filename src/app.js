const express = require("express");
const app = express();
app.use(express.json())
page=[]

app.post("/page",(req,res)=>{

    page.push(req.body)
    console.log(page);
    
    res.send("created node enjoyed"); 

}) 

app.get("/page",(req,res)=>{
    res.send(page)
})   

app.delete("/page/:index",(req,res)=>{
     delete page[req.params.index]
     res.send("node deleted successfully");

}) 

app.patch("/page/:index",(req,res)=>{
     page[req.params.index].name= req.body.name
    res.send("updated successfully")
})


module.exports = app