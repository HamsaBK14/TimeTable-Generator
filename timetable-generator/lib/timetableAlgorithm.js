import Professor from "@/models/Professor";
import Subject from "@/models/Subject";
import Room from "@/models/Room";

// Helper function to check if slot is free
function isSlotFree(timetable, day, timeSlot) {
  return !timetable[day].some(entry => entry.time === timeSlot);
}

// Main generator
export async function generateTimetable() {
  const professors = await Professor.find();
  const subjects = await Subject.find();
  const classrooms = await Room.find();

  const timetable = {
    Monday: [],
    Tuesday: [],
    Wednesday: [],
    Thursday: [],
    Friday: []
  };

  for (const subject of subjects) {
    const professor = professors.find(p => p.name === subject.professor);
    if (!professor) continue;
    

  for (const day of professor.availability.keys()) {
    for (const slot of professor.availability.get(day)) {
        if (isSlotFree(timetable, day, slot)) {
        const room = classrooms[Math.floor(Math.random() * classrooms.length)];
        timetable[day].push({
            subject: subject.name,
            professor: professor.name,
            slot,
            room
        });
        break;
        }
    }
    }
  }

  return timetable;
}
