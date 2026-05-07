const router = require("express").Router();

const {
  createTeacher
} = require("../controllers/userController");

const {
  authMiddleware
} = require("../middleware/authMiddleware");

const {
  adminMiddleware
} = require("../middleware/adminMiddleware");

router.post(
  "/teacher",
  authMiddleware,
  adminMiddleware,
  createTeacher
);

module.exports = router;