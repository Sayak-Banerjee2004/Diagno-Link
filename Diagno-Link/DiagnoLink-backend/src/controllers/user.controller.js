const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

function signToken(user) {
  const secret = process.env.JWT_SECRET || "dev_secret";
  const expiresIn = process.env.JWT_EXPIRES_IN || "7d";

  return jwt.sign(
    { sub: user.email, role: user.role, userId: String(user._id) },
    secret,
    { expiresIn }
  );
}

async function signup(req, res, next) {
  try {
    const { name, email, password, age, sex, location, contactNumber } = req.body || {};
    if (!name || !email || !password) {
      return res.status(400).json({ message: "name, email, password are required" });
    }

    const existing = await User.findOne({ email: String(email).toLowerCase() });
    if (existing) return res.status(409).json({ message: "Email already exists" });

    const passwordHash = await bcrypt.hash(String(password), 10);
    const user = await User.create({
      name,
      email,
      passwordHash,
      role: "user",
      age,
      sex,
      location,
      contactNumber,
    });

    return res.status(201).json({ message: "Signup successful", userId: user._id });
  } catch (err) {
    return next(err);
  }
}

async function login(req, res, next) {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) {
      return res.status(400).json({ message: "email and password are required" });
    }

    const user = await User.findOne({ email: String(email).toLowerCase() });
    if (!user) return res.status(401).json({ message: "Invalid credentials" });

    const ok = await bcrypt.compare(String(password), user.passwordHash);
    if (!ok) return res.status(401).json({ message: "Invalid credentials" });

    const token = signToken(user);
    return res.json({ message: "Login successful", token });
  } catch (err) {
    return next(err);
  }
}

async function profile(req, res, next) {
  try {
    const email = req.user?.sub;
    if (!email) return res.status(401).json({ message: "Unauthorized" });

    const user = await User.findOne({ email }).select("-passwordHash");
    if (!user) return res.status(404).json({ message: "User not found" });

    return res.json({ message: "Profile", user });
  } catch (err) {
    return next(err);
  }
}

async function forgotPassword(req, res, next) {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) {
      return res.status(400).json({ message: "email and password are required" });
    }

    const user = await User.findOne({ email: String(email).toLowerCase() });
    if (!user) return res.status(404).json({ message: "User not found" });

    user.passwordHash = await bcrypt.hash(String(password), 10);
    await user.save();

    return res.json({ message: "Password updated" });
  } catch (err) {
    return next(err);
  }
}

module.exports = { signup, login, profile, forgotPassword };

