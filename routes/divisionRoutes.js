const router = require("express").Router();

const {
  createDivision,
  getDivisions
} = require("../controllers/divisionController");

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
  createDivision
);

router.get(
  "/",
  authMiddleware,
  getDivisions
);

module.exports = router;