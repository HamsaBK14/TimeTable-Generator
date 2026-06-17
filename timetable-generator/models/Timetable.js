import mongoose from "mongoose";

const TimetableSchema = new mongoose.Schema({
  department: { type: String, required: true },
  semester: { type: Number, required: true },
  schedule: {
    type: Map,
    of: [Object], // e.g. { Monday: [{ time: "9-10", course: "Math", prof: "Dr X", room: "A1" }] }
    default: {},
  },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Timetable ||
  mongoose.model("Timetable", TimetableSchema);
