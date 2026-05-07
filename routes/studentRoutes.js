const router = require("express").Router();

const {
  createStudent,
  getStudents
} = require("../controllers/studentController");

const {
  authMiddleware
} = require("../middleware/authMiddleware");

const {
  teacherMiddleware
} = require("../middleware/teacherMiddleware");

const upload = require("../middleware/uploadMiddleware");


router.post(
  "/",
  authMiddleware,
  teacherMiddleware,
  upload.single("photo"),
  createStudent
);

router.get(
  "/",
  authMiddleware,
  getStudents
);

module.exports = router;