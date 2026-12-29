import express, { json } from "express";
import crypto from "node:crypto";
import fs from "node:fs/promises";
import cors from "cors"

const app = express();
const PORT = 8000;
app.use(express.json());
app.use(cors())

async function getTodosFromFiles() {
    let data = [];
    try {
        let raw = await fs.readFile("todos.json", "utf8");

        data = JSON.parse(raw) || [];
    } catch (error) {
        if (error.code === "ENOENT") {
            await fs.writeFile("todos.json", "[]")
        };
    }
    return data;
}

app.get("/", (req, res) => {
    res.send("Hello")

});
// api for set todo 
app.post("/todos", async (req, res) => {

    const { title, description } = req.body || {};

    if (!title?.trim()) {
        return res.status(400).json({
            success: false,
            message: "Title is require"
        })
    }
    if (!description?.trim()) {
        return res.status(400).json({
            success: false,
            message: "description is require"
        })
    }

    let newTodo = {
        id: crypto.randomUUID(),
        title, description, isCompleted: false, createdAt: Date.now()
    }

    let data = await getTodosFromFiles()
    data.push(newTodo)


    await fs.writeFile("todos.json", JSON.stringify(data, null, 2))
    res.status(201).json({
        success: true,
        message: "Todo created successfully",
        newTodo
    })

})

// api for get all todos

app.get("/todos", async (req, res) => {
    let allTodos = await getTodosFromFiles()

    res.status(200).json({
        success: true,
        message: "Todos fetched successfully",
        allTodos
    })
})

// get one todo

app.get("/todos/:id", async (req, res) => {
    const { id } = req.params;

    let allTodos = await getTodosFromFiles()
    let idTodo = allTodos.find((todo) => todo.id === id)

    if (!idTodo) {
        return res.status(404).json({
            success: false,
            message: "Todo not found"
        })

    }
    res.status(200).json({
        success: true,
        message: "Todo found successfully"
        , idTodo
    })

})

// modify single todo

app.patch("/todos/:id", async (req, res) => {
    const { id } = req.params;
    const { title, description, isCompleted } = req.body || {}
    const allTodos = await getTodosFromFiles()
    const updateTodo = allTodos.find((todo) => todo.id === id)

    if (!updateTodo) {
        return res.status(404).json({
            success: false,
            message: "Todo not found"
        })
    }

    if (title?.trim()) {
        updateTodo.title = title
    }
    if (description?.trim()) {
        updateTodo.description = description
    }
    if (typeof isCompleted === "boolean") {
        updateTodo.isCompleted = isCompleted
    }

    // allTodos.push(updateTodo)
    await fs.writeFile("todos.json", JSON.stringify(allTodos, null, 2))
    res.status(202).json({
        success: true,
        message: "Todo has been updated successfully",
        updateTodo
    })


})


// delete todos

app.delete("/todos/:id", async (req, res) => {
    const { id } = req.params;
    let allTodos = await getTodosFromFiles()
    const deletedTodo = allTodos.find((todo) => todo.id === id)
    if (!deletedTodo) {
        return res.status(404).json({
            success: false,
            message: "Todo not found"
        })
    }

    allTodos = allTodos.filter((todo) => {

        return todo.id !== deletedTodo.id
    })

    await fs.writeFile("todos.json", JSON.stringify(allTodos, null, 2))
    res.status(200).json({
        success: true,
        message: "Todo delete successfully"
    })
})
app.listen(PORT, () => {
    console.log("Server is started", PORT);
});