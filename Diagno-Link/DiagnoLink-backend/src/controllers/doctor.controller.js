const bcrypt = require("bcryptjs");
const Doctor = require("../models/Doctor");

async function signup(req, res, next) {
  try {
    const { name, email, password, age, sex, location, contactNumber } = req.body || {};
    if (!name || !email || !password) {
      return res.status(400).json({ message: "name, email, password are required" });
    }

    const existing = await Doctor.findOne({ email: String(email).toLowerCase() });
    if (existing) return res.status(409).json({ message: "Email already exists" });

    const passwordHash = await bcrypt.hash(String(password), 10);
    const doctor = await Doctor.create({
      name,
      email,
      passwordHash,
      age,
      sex,
      location,
      contactNumber,
      status: "pending",
    });

    return res.status(201).json({ message: "Doctor signup successful", doctorId: doctor._id });
  } catch (err) {
    return next(err);
  }
}

module.exports = { signup };

