import mongoose from "mongoose";

const SkillSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  level: {
    type: String,
    required: true,
    enum: ["Beginner", "Intermediate", "Advanced", "Expert"],
  },
  category: {
    type: String,
    required: true,
    trim: true,
  },
  iconUrl: {
    type: String,
    trim: true,
  },
});

const Skill = mongoose.model("Skill", SkillSchema);

export default Skill;
