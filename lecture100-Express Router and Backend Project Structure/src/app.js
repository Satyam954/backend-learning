import express from "express";
import router from "./routes/index.js";

const app = express();
const PORT = 4000;

app.get("/", (req, res) => {
  res.send("ok");
});

// route mounting
app.use("/api",router);

// app.get("/users", (req, res) => {
//     res.json({
//         data: "satyam",
//         email: "satyam@example.com",
//         age: 20,
//     })

// })

app.listen(PORT, () => {
  console.log("Server is running on PORT", PORT);
});
