const express = require("express")
const cors = require("cors")
const taskRoutes = require("./routes/taskRoutes");
const connectDB = require("./config/db")
const dotenv = require("dotenv")
dotenv.config()

const projectRoutes = require("./routes/projectRoutes");
const teamRoutes = require("./routes/teamRoutes");
const userRoutes = require("./routes/userRoutes")
const authRoutes = require("./routes/authRoutes")
const errormiddleware = require("./middleware/errorhandlingmiddleware")
const limiter = require("./middleware/ratelimitmiddleware")
const app = express()

connectDB()
 
const allowedorigins = [
    "http://localhost:5173",
    "https://class-project-three-indol.vercel.app"
    
]

const corsoption = {
    origin: function(origin, callback) {
        if (!origin) {
            return callback(null, true)
        }

        if (allowedorigins.includes(origin)) {
            callback(null, true)
        }
        else {
            callback(new Error("Not allowed by CORS"))
        }
    },

    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],

    allowedHeaders: ["Content-Type", "Authorization"]
}

app.use(cors(corsoption))
app.use(express.json())

//app.use("/api/users/login",limiter)
//app.use("/api/users/register",limiter)
app.use("/api/projects", projectRoutes);
app.use("/api/users",limiter,userRoutes)
app.use("/api/users",limiter,authRoutes)
app.use("/api/tasks", taskRoutes);
app.use("/api/teams", teamRoutes);
app.use(errormiddleware)

app.listen(5001, () => {
    console.log("Server is running on port 5001")
})
 