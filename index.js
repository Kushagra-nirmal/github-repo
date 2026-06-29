const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config();

const Student = require("./models/Student");

const app = express();
app.use(express.json());


// ---------------- DB CONNECTION ----------------
mongoose.connect(process.env.MONGODB_URL)
    .then(() => console.log("MONGODB CONNECTED"))
    .catch((err) => console.log("Unable to Connect DB ", err));


// ---------------- CREATE STUDENT ----------------
app.post("/api/students", async (req, res) => {
    try {
        const { name, email, city } = req.body;

        if (!name || !email || !city) {
            return res.status(400).json({
                success: false,
                message: "name, email and city are required"
            });
        }

        const student = await Student.create({ name, email, city });

        res.status(201).json({
            success: true,
            message: "Record Saved",
            data: student
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Server Error",
            error: err.message
        });
    }
});


// ---------------- GET ALL STUDENTS ----------------
app.get("/api/students", async (req, res) => {
    try {
        const students = await Student.find();

        res.status(200).json({
            success: true,
            message: "All Records",
            data: students
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Server Error",
            error: err.message
        });
    }
});


// ---------------- UPDATE STUDENT ----------------
app.put("/api/students/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const student = await Student.findByIdAndUpdate(
            id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student Not Found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Record Updated",
            data: student
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Server Error",
            error: err.message
        });
    }
});


// ---------------- DELETE STUDENT ----------------
app.delete("/api/students/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const student = await Student.findByIdAndDelete(id);

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Invalid Student ID"
            });
        }

        res.status(200).json({
            success: true,
            message: "Record Deleted"
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Unable to Delete",
            error: err.message
        });
    }
});


// ---------------- SERVER ----------------
const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
    console.log("Server Connected at " + PORT);
});