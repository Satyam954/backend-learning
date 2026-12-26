import express from "express";
import notes from "./notes.json" with {type: 'json'}

const app = express()
app.use(express.json())

app.get("/", (req, res) => {
  res.json("Data is here ")
});


app.get("/notes/:id", (req, res) => {
  let newNots = [...notes]
  let { id } = req.params
  newNots = notes.find((note) => note.id === Number(id))
  if (newNots) {
    return res.json(newNots)
  }
  res.status(404).json({ message: "This id note is not available" })
})

app.get("/notes", (req, res) => {
  let newNots = [...notes];
  console.log(req.headers)

  let { title, category } = req.query


  if (title) {
    newNots = newNots.filter((note) => note.title.toLowerCase().includes(title.toLowerCase()))

  }
  if (category) {
    newNots = newNots.filter((note) => note.category.toLowerCase().includes(category.toLowerCase()))
  }
  if ((title || category) && (newNots.length === 0)) {
    return res.status(404).json({ message: "no data found" })
  }
  res.json(newNots)
})

app.post("/notes", (req, res) => {

  const { title, content, category ,pinned} = req.body
  let newId = notes.length + 1
  let addNote = {
    id:newId,
    title,
    content,
    category,
    pinned
  }
  notes.push(addNote);
  res.status(201).json({
    addNote,
    message: "note has been added"
  })
})










app.listen(8000, () => {
  console.log("Server is started at port number", 8000);
}
)