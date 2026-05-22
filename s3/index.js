import express from "express"
import uploadRoutes from "./routes/upload.js"

const app = express();
const PORT = process.env.PORT || 4000

app.use(express.json());

app.get("/",(req,res) => {
    res.json({message: "server is on"})
})

app.use("/api", uploadRoutes)

app.listen(PORT,()=>{
    console.log("Server is running on http://localhost:",PORT);
})