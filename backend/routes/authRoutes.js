const express = require("express");
const bcrypt = require("bcryptjs");
const router = express.Router();
const Student = require("../models/Student");

/* ================= STUDENT REGISTER ================= */
router.post("/auth/student/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingStudent = await Student.findOne({ email });
    if (existingStudent) {
      return res.status(400).json({ message: "Email already registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const student = new Student({
      name,
      email,
      password: hashedPassword
    });

    await student.save();

    return res.status(201).json({
      message: "Registration successful",
      student: {
        id: student._id,
        name: student.name,
        email: student.email
      }
    });

  } catch (error) {
    console.error("REGISTER ERROR 👉", error);
    return res.status(500).json({ message: "Server error" });
  }
});

/* ================= STUDENT LOGIN ================= */
router.post("/auth/student/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const student = await Student.findOne({ email });

    if (!student) {
      return res.status(401).json({
        message: "Not registered. Please register first."
      });
    }

    const isMatch = await bcrypt.compare(password, student.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid password" });
    }

    return res.json({
      message: "Login successful",
      student: {
        id: student._id,
        name: student.name,
        email: student.email
      }
    });

  } catch (error) {
    console.error("LOGIN ERROR 👉", error);
    return res.status(500).json({ message: "Server error" });
  }
});

/* ================= ADMIN LOGIN ================= */
router.post("/auth/admin/login", (req, res) => {
  const { email, password } = req.body;

  if (email === "admin@gmail.com" && password === "admin123") {
    return res.json({
      message: "Admin login successful",
      role: "admin"
    });
  }

  return res.status(401).json({ message: "Invalid admin credentials" });
});

module.exports = router;
