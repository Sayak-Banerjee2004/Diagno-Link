const express = require("express");
const {
  signup,
  login,
  profile,
  forgotPassword,
} = require("../controllers/user.controller");
const { requireAuth } = require("../middlewares/auth");

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.get("/profile", requireAuth, profile);
router.post("/forgot-password", forgotPassword);

module.exports = router;

