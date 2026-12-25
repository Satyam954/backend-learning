import express from "express"
import products from "./products.json" with {type: 'json'}
const app = express()
app.use(express.text())  //middleware
app.use(express.json())

const students = [
    {
        id: 1,
        name: "aditya",
        age: 20
    },
    {
        id: 2,
        name: "rahul",
        age: 18
    },
    {
        id: 3,
        name: "doom",
        age: 19
    },
    {
        id: 4,
        name: "kavya",
        age: 21
    }
]


// console.log(products);

app.get("/", (req, res) => {
    res.status(202)
    res.send("hii")
})
app.get("/about", (req, res) => {
    res.status(202)
    res.send("about")
})
app.get("/contact", (req, res) => {
    res.status(202)
    res.send("contact")
})
app.get("/students/:id", (req, res) => {  //parameter  we know we that ye chiz chahiyee hi chahiye like id hme ye chahiye hi chahiye
    //    console.log( res.url)  if we code in node js
    // console.log(req.params) // an object of parameters
    const { id } = req.params
    console.log(id);
    let student = students.find((stud) => { return stud.id === Number(id) })

    if (student) {
        return res.json(student)
    }
    // res.status(404)
    // res.json({message:`Student not found with id=${id}`});
    // method chaining jsconcepts 
    // console.log("hi");
    res.status(404).json({ message: `Student not found with id=${id}` });

});


app.get("/products", (req, res) => {  //requst query  we use it query is on wish if user want to sort on price name product company etc  {query parametes are key value pairs }
    // console.log(req.url);  //if we are code in node js
    // console.log(req.query);

    const { name } = req.query;
console.log(req.headers["token"]);
    let result = [...products]
    if (name) {
        result = result.filter((p) => p.name.toLowerCase().includes(name.toLowerCase()));

        if (result.length) {
            return res.json(result)
        } return res.status(404).json({ message: "Product not found" })
    }
    // console.log(result);
    // console.log(products);
    res.json(result)


});

app.post("/products", (req, res) => {    //to create something
    // console.log(req.body);
    const {name,price,catogery} =req.body
    let newId=products.length+1
    let neProducts ={
        newId,
        name,
        price,
        catogery,
        rating:0
    }

    products.push(neProducts)
    res.status(201).json({
        data:neProducts,
        message:"Product created successfuly"
    })
})






app.listen(5050, () => {
    console.log("server is running on PORT", 5050);
})