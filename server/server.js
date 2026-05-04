import express, { json } from "express";
import { connect, Schema, model } from "mongoose";
import cors from "cors";
import mongoose from "mongoose";
const app = express();
app.use(cors());
app.use(json());
connect("mongodb+srv://jyrabalong:jyra123@cluster0.7k9tycw.mongodb.net/aptech?retryWrites=true&w=majority")
.then(() => console.log("MongoDB Connected"))
.catch(console.error);
const userSchema = new mongoose.Schema({
    id: String,
    studentId: String,
    fullName: String,
    course: String,
    yearLevel: String,
    email: String,
    status: String
    });
    const User = model("studentform", userSchema, "studentform");
    // Routes (clean version)
    app.post("/studentform", async (req, res) => {
    try {
        console.log(req.body);
    const user = await User.create(req.body);
    res.json({ message: "User registered successfully", user });
    } catch (err) {
    res.status(500).json({ error: err.message });
    }
    });
    // Start server
    app.listen(5000, () => console.log("Server running on port 5000"));