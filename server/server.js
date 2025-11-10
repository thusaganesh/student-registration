// server.js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const multer = require("multer");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// serve uploaded files
app.use("/uploads", express.static("uploads"));

// ✅ Connect to MongoDB (local)
mongoose
  .connect("mongodb://127.0.0.1:27017/studentDB", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB Error:", err));

// ✅ Create a folder for uploads if it doesn't exist
const fs = require("fs");
const uploadDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

// ✅ Multer configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});
const upload = multer({ storage });

// ✅ Student Schema
const studentSchema = new mongoose.Schema({
  name: String,
  email: String,
  age: Number,
  gender: String,
  
  courses: [String],
  document: String,
});

const Student = mongoose.model("Student", studentSchema);

// ✅ API route for registration
app.post("/register", upload.single("document"), async (req, res) => {
  try {
    const { name, email, age, gender,  courses } = req.body;
    const document = req.file ? req.file.path : "";

    const newStudent = new Student({
      name,
      email,
      age,
      gender,
      
      courses: Array.isArray(courses) ? courses : [courses],
      document,
    });

    await newStudent.save();
    res.json({ message: "Student Registered Successfully!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error registering student" });
  }
});

// ✅ Start server
const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
