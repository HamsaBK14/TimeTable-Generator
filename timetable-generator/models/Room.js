import mongoose from "mongoose";

const RoomSchema = new mongoose.Schema({
  roomNumber: { type: String, required: true },
  capacity: { type: Number, required: true },
  type: { type: String, enum: ["Lecture", "Lab"], default: "Lecture" },
});

export default mongoose.models.Room || mongoose.model("Room", RoomSchema);
