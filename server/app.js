import express from "express"
import cors from "cors"
import userRoutes from './routes/user.route.js'
import todoRoutes from './routes/todo.route.js'
import dotenv from "dotenv"
import cookieParser from "cookie-parser"
import { connectDB } from "./config/db.js"
dotenv.config()
const port = process.env.PORT || 3000
const app = express()
connectDB();
app.use(cors({
  origin:"http://localhost:5173",
  credentials:true
}))
app.use(express.json());
app.use(cookieParser())
app.use('/api/user',userRoutes);
app.use('/api/todo',todoRoutes);
app.listen(port,()=>{
  console.log(`Server is running on port ${port}`)
})