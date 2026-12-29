import express from "express"

const productRoute = express.Router()

console.log("pro");
productRoute.get("/:id", (req, res) => {

    res.json({

        data: {
            name: "Iphone 889 pro max ultra dr doom"
            ,
            price: 45845,
        },

    })

})



export default productRoute;