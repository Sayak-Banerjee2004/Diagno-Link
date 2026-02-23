const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    role: { type: String, default: "doctor" },
    age: { type: Number },
    sex: { type: String },
    location: { type: String },
    contactNumber: { type: String },
    specialities: { type: [String], default: [] },
    status: { type: String, default: "pending" }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Doctor", doctorSchema);

