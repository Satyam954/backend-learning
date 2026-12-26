import express from "express";
import crypto from "node:crypto";
import fs from "node:fs/promises";
const app = express();
const PORT = 5005;
app.use(express.json());

app.get("/", (req, res) => {
    res.send("helo");
});

async function getTodosFromFiles(params) {
    let data = [];
    try {
        let raw = await fs.readFile("todos.json", "utf8");
        data = JSON.parse(raw) || [];
    } catch (error) {
        if (error.code === "ENOENT") {
            await fs.writeFile("todos.json", "[]");
        }
    }
    return data;
}
// create todo api
app.post("/todos", async (req, res) => {
    const { title, description } = req.body || {};

    if (!title?.trim()) {
        res.status(400).json({
            sucess: false,
            message: "Title is required",
        });
    }
    if (!description?.trim()) {
        res.status(400).json({
            sucess: false,
            message: "Description is required",
        });
    }

    let newTodo = {
        id: crypto.randomUUID(),
        title,
        description,
        isCompleted: false,
        createdAt: Date.now(),
    };

    // let data=[]
    // try {
    //    let raw = await fs.readFile("todos.json", "utf8")
    //    data=JSON.parse(raw) || [];
    // } catch (error) {
    //     if (error.code==="ENOENT") {
    //         await fs.writeFile("todos.json","[]")
    //     }

    // } iska fucntion create kr lia hai

    let data = await getTodosFromFiles();
    console.log(data);
    data.push(newTodo);
    await fs.writeFile("todos.json", JSON.stringify(data, null, 2));
    res.status(201).json({
        sucess: true,
        message: "Todo created successfully",
        data: newTodo,
    });
});

// get all todos

app.get("/todos", async (req, res) => {
    let data = await getTodosFromFiles();

    res.status(200).json({
        sucess: true,
        message: "Todos fetched sucessfully",
        data,
    });
});

// get one todo
app.get("/todos/:id", async (req, res) => {
    const { id } = req.params;

    const todos = await getTodosFromFiles();

    const todo = todos.find((todo) => todo.id === id);
    if (!todo) {
        return res.status(404).json({
            sucess: false,
            message: "Todo not found",
        });
    }
    res.status(200).json({
        sucess: true,
        message: "Todo fetched sucessfully",
        data: todo,
    });
});

app.patch("/todos/:id", async (req, res) => {
    const { id } = req.params;
    const { title, description, isCompleted } = req.body || {};

    const todos = await getTodosFromFiles();

    const updateTodos = todos.find((todo) => todo.id === id);
    if (!updateTodos) {
        return res.status(404).json({
            sucess: false,
            message: "Todo not found",
        });
    }

    if (title?.trim()) {
        updateTodos.title = title;
    }
    if (description?.trim()) {
        updateTodos.description = description;
    }
    if (typeof isCompleted === "boolean") {
        updateTodos.isCompleted = isCompleted;
    }

    // todos.map((todo) => {
    //     if (todo.id === id) {
    //         return updateTodos;
    //     }
    //     return todo
    // })
    await fs.writeFile("todos.json", JSON.stringify(todos, null, 2))
    res.status(200).json({
        sucess: true,
        message: "Todo update sucessfully",
        data: updateTodos,
    });
});


// delete todo

app.delete("/todos/:id", async(req, res) => {
    const { id } = req.params;

    let todos = await getTodosFromFiles()

    const deleteTodo = todos.find((todo) => todo.id === id)
    if (!deleteTodo) {
        return res.status(404).json({
            sucess: false,
            message: "Todo not found",
        });
    }
      todos=todos.filter((todo) => {
        if (todo.id!==id) {
            return todo
        }
    })
    await fs.writeFile("todos.json",JSON.stringify(todos,null,2))

  res.status(200).json({
        sucess: true,
        message: "Todo delete sucessfully",
       
    });

})
app.listen(PORT, () => {
    console.log("Server is running on port", PORT);
});
