import mongoose from "mongoose";
import dotenv from "dotenv";
import Skill from "./db/skill.js";
import Project from "./db/project.js";

dotenv.config();

// Connect to MongoDB
mongoose
  .connect(process.env.MONGODB_URI, { dbName: process.env.DB_NAME })
  .then(async () => {
    console.log("✅ Connected to MongoDB");

    try {
      // Check collections
      const collections = await mongoose.connection.db
        .listCollections()
        .toArray();
      const collectionNames = collections.map((col) => col.name);

      console.log("📊 Available collections:", collectionNames);

      // Check if skills collection exists
      if (collectionNames.includes("skills")) {
        console.log("✅ Skills collection exists");

        // Count skills
        const skillCount = await Skill.countDocuments();
        console.log(`📈 Skills in collection: ${skillCount}`);

        if (skillCount > 0) {
          const skills = await Skill.find().limit(5);
          console.log(
            "📝 Sample skills:",
            skills.map((s) => `${s.name} (${s.level})`)
          );
        } else {
          console.log("⚠️ Skills collection is empty");
        }
      } else {
        console.log("❌ Skills collection does not exist");
        console.log("💡 Run: node seedData.js to create sample data");
      }

      // Check if projects collection exists
      if (collectionNames.includes("projects")) {
        console.log("✅ Projects collection exists");

        // Count projects
        const projectCount = await Project.countDocuments();
        console.log(`📈 Projects in collection: ${projectCount}`);

        if (projectCount > 0) {
          const projects = await Project.find().limit(3);
          console.log(
            "📝 Sample projects:",
            projects.map((p) => p.title)
          );
        } else {
          console.log("⚠️ Projects collection is empty");
        }
      } else {
        console.log("❌ Projects collection does not exist");
      }
    } catch (error) {
      console.error("❌ Error checking collections:", error);
    } finally {
      mongoose.connection.close();
    }
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err);
  });
