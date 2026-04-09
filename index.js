import express from "express"
import morgan from "morgan"
import dotenv from "dotenv"

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3000
let users = []


app.use(express.json())
app.use(morgan("tiny"))

app.use((req, res, next) => {
    req.requestTime = new Date().toISOString()
    next()
})

app.get("/", (req, res) => {
    res.json({ status: true, message: "Hello From Server" })
})


app.get("/user/:username", (req, res) => {
    const { username } = req.params
    const findSingleUser = users.find((user) => user.username === username)

    
    if (!findSingleUser) {
        return res.status(404).json({
            status: false,
            message: "User not found"
        })
    }

    res.json({
        status: true,
        message: "Fetch Single User.",
        user: findSingleUser
    })
})

app.post("/users", (req, res) => {
    const user = req.body
    
    
    if(!user.username) {
        return res.status(400).json({ status: false, message: "Username is required" })
    }

    users.push(user)
    res.status(201).json({
        status: true,
        message: "User Added Successfully"
    })
})

/
app.get("/users", (req, res) => {
    res.json({
        status: true,
        message: "User data fetch Successfully",
        data: users,
        time: req.requestTime  
    })
})


app.put("/users/:username", (req, res) => {
    const newUserDate = req.body
    const { username } = req.params

    const userIndex = users.findIndex((u) => u.username === username)

    if (userIndex === -1) {
        return res.status(404).json({ status: false, message: "User not found" })
    }

    
    users[userIndex] = { ...users[userIndex], ...newUserDate }

    res.json({
        status: true,
        message: "User Updated Successfully"
    })
})


app.delete("/users/:username", (req, res) => {
    const { username } = req.params
    const initialLength = users.length
    
    users = users.filter((u) => u.username !== username)

    if (users.length === initialLength) {
        return res.status(404).json({ status: false, message: "User not found to delete" })
    }

    res.json({
        status: true,
        message: "User deleted Successfully"
    })
})

app.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}`)
})