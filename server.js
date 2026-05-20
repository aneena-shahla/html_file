const cors = require("cors");
const express = require("express");
const mongoose = require("mongoose");




require("dotenv").config();

const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/uploads", express.static("uploads"));

const {authMiddleware} = require("./middleware/authMiddleware");
const {adminMiddleware} = require("./middleware/adminMiddleware");
const userRoutes = require("./routes/userRoutes");
const classRoutes = require("./routes/classRoutes");
const divisionRoutes = require("./routes/divisionRoutes");
const subjectRoutes = require("./routes/subjectRoutes");
const studentRoutes = require("./routes/studentRoutes");

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/classes", classRoutes);
app.use("/api/divisions", divisionRoutes);
app.use("/api/subjects", subjectRoutes);
app.use("/api/students", studentRoutes);



mongoose.connect(process.env.MONGO_URL)
.then(() => {
  console.log("MongoDB Connected");
})
.catch((err) => {
  console.log(err);
});



app.get("/", (req, res) => {
  res.send("School Management API Running");
});

app.get(
  "/api/admin/dashboard",
  authMiddleware,
  adminMiddleware,
  (req, res) => {

    res.json({
      message: "Welcome Admin Dashboard"
    });

});

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});