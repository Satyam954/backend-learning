import http from "node:http"


const shoes = [{ name: "Pumaa", size: 20, price: 200 },
{ name: "Cobra", size: 2, price: 21500 },
{ name: "Micro", size: 5, price: 1500 },
{ name: "Addidas", size: 10, price: 20000 }]

const phones = [{ name: "Redmi", price: 20000 },
{ name: "Oneplus", price: 21500 },
{ name: "Micro", price: 1500 },
{ name: "Jio", size: 10, price: 20000 }]
const server = http.createServer((req, res) => {
    // console.log("HTTP Method", req.method);
    // console.log("HEADERS",req.headers);
    // console.log("url",req.url); 
    // console.log(res);

    // console.log(req.url);

    let { url, method } = req
    if (url === "/") {
        res.end("<h1>Welcome to Ecommerce Website</h1>")
    } else if (url === "/shoes" && method === "GET") {
        res.setHeader("Content-type", "application/json")
        res.end(JSON.stringify(shoes))
    } else if (url === "/shoes" && method === "POST") {
        res.setHeader("Content-type", "application/json")

        req.on("data",(chunks)=>{  //Ye ek event listener hai. Iska matlab hai—"jab bhi request mein naya data ka tukda (chunk) aaye, tab ye function chala do." 
            shoes.push(JSON.parse(chunks.toString())); 
        })
        res.end("Shoes added")
    }
    else if (url === "/phones") {
        res.setHeader("Content-type", "application/json")
        res.end(JSON.stringify(phones))

    }
    else {
        res.end("not found")
    }
    // res.statusCode = "404"
    // res.end("Hello ,this is responce")
    // res.end("<h1>This is  html tag</h1>")
    // res.setHeader("Content-type","plain/text")
    // res.setHeader("Content-type", "application/json")
    // res.end(JSON.stringify({ name: "satyam", age: 20 }))
    console.log("Request has arrived");
})


server.listen(3002, () => {
    console.log("server is running at port number", 3002);
})

console.log("server start....");
console.log("hyee");