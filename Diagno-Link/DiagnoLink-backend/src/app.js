const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const dotenv = require("dotenv");

dotenv.config();

const userRoutes = require("./routes/user.routes");
const doctorRoutes = require("./routes/doctor.routes");

const app = express();

app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());
app.use(morgan("dev"));

app.get("/", (req, res) => {
  res.json({ message: "DiagnoLink backend is running", health: "/health" });
});

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/user", userRoutes);
app.use("/doctor", doctorRoutes);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.use((err, req, res, next) => {
  console.error(err);
  res
    .status(err.status || 500)
    .json({ message: err.message || "Internal server error" });
});

module.exports = app;

