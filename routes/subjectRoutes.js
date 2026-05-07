const router = require("express").Router();

const {
  createSubject,
  getSubjects
} = require("../controllers/subjectController");

const {
  authMiddleware
} = require("../middleware/authMiddleware");

const {
  adminMiddleware
} = require("../middleware/adminMiddleware");


router.post(
  "/",
  authMiddleware,
  adminMiddleware,
  createSubject
);

router.get(
  "/",
  authMiddleware,
  getSubjects
);

module.exports = router;