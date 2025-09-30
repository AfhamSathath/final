
import express from "express";
// Removed socket.io for simple local MongoDB connection
import cors from "cors";
import User from "./models/User.js"; // adjust path as needed
import bcrypt from "bcryptjs";
import connectDB from "./db.js";
import dotenv from "dotenv";

dotenv.config();
connectDB();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(cors());

// MongoDB connection handled by connectDB()

// Registration route
app.post("/auth/register", async (req, res) => {
  try {
    const { name, email, password, role, companyReg, contactNumber, location } = req.body;
    // Validate required fields
    if (!name || !email || !password) {
      return res.status(400).json({ message: "Name, email, and password are required." });
    }

    // Check for duplicate email
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already registered." });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = new User({
      name,
      email,
      password: hashedPassword,
      role,
      companyReg,
      contactNumber,
      location
    });
    await user.save();
    res.json({ message: "Registration successful", user });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.get("/api/hello", (_req, res) => {
  res.json({ message: "Hello from Express 👋" });
});

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});

// Real-time: emit user changes

io.on("connection", (socket) => {
  console.log("Socket connected:", socket.id);
  // Optionally send initial data
  // User.find().then(users => socket.emit("userList", users));
});
