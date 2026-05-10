import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv"

import userRoutes from "./routes/userRoutes.js";

const app = express();

dotenv.config()

// Middleware
app.use(express.json());


// Routes
app.use("/api", userRoutes);


// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)

// mongodb+srv://crud_user:crud@123@cluster0.zbcjld2.mongodb.net/?appName=Cluster0

.then(() => {
    console.log("MongoDB Connected");
})

.catch((err) => {
    console.log(err);
});


// Server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server Running on Port ${PORT}`);
});