const router = require("express").Router();

const {
  createClass,
  getClasses
} = require("../controllers/classController");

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
  createClass
);

router.get(
  "/",
  authMiddleware,
  getClasses
);

module.exports = router;