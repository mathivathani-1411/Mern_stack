const express = require("express");
const Course = require("../models/Course");
const Enrollment = require("../models/Enrollment");
const router = express.Router();

/* ================= GET ALL COURSES ================= */
router.get("/", async (req, res) => {
  try {
    const courses = await Course.find();
    res.json(courses);
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
});
/* ================= ADMIN: GET PENDING REQUESTS ================= */
router.get("/admin/requests", async (req, res) => {
  const enrollments = await Enrollment.find({ status: "pending" });
  res.json(enrollments);
});



/* ================= COURSE QUIZ ================= */
router.get("/quiz/:id", async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course || !course.quiz) {
      return res.status(404).json({ message: "Quiz not found" });
    }
    res.json(course.quiz);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

/* ================= GET SINGLE COURSE ================= */
router.get("/:id", async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({ msg: "Course not found" });
    }

    res.json(course);
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
});

module.exports = router;
