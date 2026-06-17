import mongoose from "mongoose";

const ProfessorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  department: { type: String, required: true },
  subjects: [{ type: String }], // e.g. ["Math", "Physics"]
  availability: {
    // which days and times prof is free
    type: Map,
    of: [String], // e.g. { "Monday": ["9-10", "11-12"], "Tuesday": ["10-11"] }
    default: {},
  },
});

export default mongoose.models.Professor ||
  mongoose.model("Professor", ProfessorSchema);
