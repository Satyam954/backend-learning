import express from "express"

const app = express()
const PORT = 5007;
app.get("/", (req, res) => {
    res.send("ok")
})


function isAuthorized(req, res, next) {
    const id = Number(req.params.id)
    const isOwner = id === 5

    if (isOwner) {
        return next()
    }
    res.status(403).json({
        sucess: false,
        message: "Unauthorized"
    })
}



function updateProfile(req, res) {
    res.json({
        sucess: true,
        message: "Profile updated"
    })

}
app.patch("/profile/:id", isAuthorized, updateProfile)





app.listen(PORT, () => {
    console.log(`Server is runnig: http://localhost:${PORT}`);
})