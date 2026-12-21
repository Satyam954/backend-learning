import express from "express"


const server=express()


server.get("/",(req,res)=>{
    // res.end("hello this is express server")
    res.send("hello this is express server")
});

server.get("/users",(req,res) => {
  res.json({name:"Satyam",age:20,});
});

server.listen(8000,()=>{
    console.log("My server is running at port number",8000);
})
