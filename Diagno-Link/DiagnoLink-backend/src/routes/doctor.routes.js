const express = require("express");
const { signup } = require("../controllers/doctor.controller");

const router = express.Router();

router.post("/signup", signup);

module.exports = router;

