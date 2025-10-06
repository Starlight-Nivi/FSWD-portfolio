import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";
import Contact from "./db/contact.js";
import User from "./db/user.js";
import Skill from "./db/skill.js";
import Project from "./db/project.js";

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key";

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Connect to MongoDB
mongoose
  .connect(process.env.MONGODB_URI, { dbName: process.env.DB_NAME })
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// ✅ Authentication middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1]; // Bearer TOKEN

  if (!token) {
    return res.status(401).json({ error: "Access token required" });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: "Invalid or expired token" });
    }
    req.user = user;
    next();
  });
};

const authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ error: "No token provided" });
  const token = authHeader.split(" ")[1];
  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: "Invalid token" });
    req.user = user;
    next();
  });
};

// ✅ Admin check function
const ADMIN_EMAILS = ["nivi422@gmail.com", "admin@example.com"];

const requireAdmin = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.userId);
    if (!user || !ADMIN_EMAILS.includes(user.email)) {
      return res.status(403).json({ error: "Access denied. Admins only." });
    }
    next();
  } catch (error) {
    return res.status(500).json({ error: "Server error" });
  }
};

// ✅ Authentication Routes
app.post("/api/auth/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: "All fields are required" });
    }

    if (password.length < 6) {
      return res
        .status(400)
        .json({ error: "Password must be at least 6 characters" });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: "User already exists" });
    }

    // Create new user
    const user = new User({ name, email, password });
    await user.save();

    // Generate JWT token
    const token = jwt.sign({ userId: user._id }, JWT_SECRET, {
      expiresIn: "7d",
    });

    res.status(201).json({
      message: "User created successfully",
      token,
      user: { id: user._id, name: user.name, email: user.email },
    });
  } catch (error) {
    console.error("Signup error:", error);
    res.status(500).json({ error: "Server error" });
  }
});

// ✅ Admin Routes - Certificates CRUD (protected)

app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required" });
    }

    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ error: "Invalid credentials" });
    }

    // Check password
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(400).json({ error: "Invalid credentials" });
    }

    // Generate JWT token
    const token = jwt.sign({ userId: user._id }, JWT_SECRET, {
      expiresIn: "7d",
    });

    res.json({
      message: "Login successful",
      token,
      user: { id: user._id, name: user.name, email: user.email },
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ error: "Server error" });
  }
});

app.post("/api/auth/logout", (req, res) => {
  res.json({ message: "Logout successful" });
});

// ✅ Routes
app.get("/api/skills", async (req, res) => {
  try {
    const skills = await Skill.find();
    res.json(skills);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch skills" });
  }
});

app.get("/api/projects", async (req, res) => {
  try {
    const projects = await Project.find();
    res.json(projects);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch projects" });
  }
});


app.post("/api/contact", async (req, res) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: "All fields required" });
    }
    const newContact = new Contact({ name, email, message });
    await newContact.save();
    res.json({ success: true, message: "Contact saved successfully" });
  } catch (err) {
    console.error("❌ Error saving contact:", err);
    res.status(500).json({ error: "Server error" });
  }
});

app.get("/api/contacts", async (req, res) => {
  try {
    const contacts = await Contact.find();
    res.json(contacts);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch contacts" });
  }
});

// ✅ Admin Routes - Contacts CRUD (protected)
app.post("/api/contacts", authenticate, requireAdmin, async (req, res) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: "Name, email, and message are required" });
    }
    const newContact = new Contact({ name, email, message });
    await newContact.save();
    res.status(201).json({ message: "Contact created successfully", contact: newContact });
  } catch (error) {
    console.error("Error creating contact:", error);
    res.status(500).json({ error: "Server error" });
  }
});

app.put("/api/contacts/:id", authenticate, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: "Name, email, and message are required" });
    }

    const updatedContact = await Contact.findByIdAndUpdate(
      id,
      { name, email, message },
      { new: true, runValidators: true }
    );
    if (!updatedContact) {
      return res.status(404).json({ error: "Contact not found" });
    }
    res.json({ message: "Contact updated successfully", contact: updatedContact });
  } catch (error) {
    if (error?.name === "CastError") {
      return res.status(400).json({ error: "Invalid contact ID" });
    }
    console.error("Error updating contact:", error);
    res.status(500).json({ error: "Server error" });
  }
});

app.delete("/api/contacts/:id", authenticate, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Contact.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ error: "Contact not found" });
    }
    res.json({ message: "Contact deleted successfully" });
  } catch (error) {
    if (error?.name === "CastError") {
      return res.status(400).json({ error: "Invalid contact ID" });
    }
    console.error("Error deleting contact:", error);
    res.status(500).json({ error: "Server error" });
  }
});

// ✅ Admin Routes - Projects CRUD (protected)
app.post("/api/projects", authenticate, requireAdmin, async (req, res) => {
  try {
    const { title, description, github, live, imageUrl } = req.body;

    if (!title || !description) {
      return res
        .status(400)
        .json({ error: "Title and description are required" });
    }

    const newProject = new Project({
      title,
      description,
      github: github || "",
      live: live || "",
      imageUrl: imageUrl || "",
    });

    await newProject.save();
    res
      .status(201)
      .json({ message: "Project created successfully", project: newProject });
  } catch (error) {
    console.error("Error creating project:", error);
    res.status(500).json({ error: "Server error" });
  }
});

app.put("/api/projects/:id", authenticate, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, github, live, imageUrl } = req.body;

    const updatedProject = await Project.findByIdAndUpdate(
      id,
      { title, description, github, live, imageUrl },
      { new: true }
    );

    if (!updatedProject) {
      return res.status(404).json({ error: "Project not found" });
    }

    res.json({
      message: "Project updated successfully",
      project: updatedProject,
    });
  } catch (error) {
    console.error("Error updating project:", error);
    res.status(500).json({ error: "Server error" });
  }
});

app.delete(
  "/api/projects/:id",
  authenticate,
  requireAdmin,
  async (req, res) => {
    try {
      const { id } = req.params;

      const deletedProject = await Project.findByIdAndDelete(id);

      if (!deletedProject) {
        return res.status(404).json({ error: "Project not found" });
      }

      res.json({ message: "Project deleted successfully" });
    } catch (error) {
      console.error("Error deleting project:", error);
      res.status(500).json({ error: "Server error" });
    }
  }
);

// ✅ Admin Routes - Skills CRUD (protected)
app.post("/api/skills", authenticate, requireAdmin, async (req, res) => {
  try {
    const { name, level, category, iconUrl } = req.body;

    if (!name || !level || !category) {
      return res
        .status(400)
        .json({ error: "Name, level, and category are required" });
    }

    const newSkill = new Skill({
      name,
      level,
      category,
      iconUrl: iconUrl || "",
    });

    await newSkill.save();
    res
      .status(201)
      .json({ message: "Skill created successfully", skill: newSkill });
  } catch (error) {
    console.error("Error creating skill:", error);
    res.status(500).json({ error: "Server error" });
  }
});

app.put("/api/skills/:id", authenticate, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { name, level, category, iconUrl } = req.body;

    const updatedSkill = await Skill.findByIdAndUpdate(
      id,
      { name, level, category, iconUrl },
      { new: true }
    );

    if (!updatedSkill) {
      return res.status(404).json({ error: "Skill not found" });
    }

    res.json({ message: "Skill updated successfully", skill: updatedSkill });
  } catch (error) {
    console.error("Error updating skill:", error);
    res.status(500).json({ error: "Server error" });
  }
});

app.delete("/api/skills/:id", authenticate, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;

    const deletedSkill = await Skill.findByIdAndDelete(id);

    if (!deletedSkill) {
      return res.status(404).json({ error: "Skill not found" });
    }

    res.json({ message: "Skill deleted successfully" });
  } catch (error) {
    console.error("Error deleting skill:", error);
    res.status(500).json({ error: "Server error" });
  }
});

// ✅ Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
