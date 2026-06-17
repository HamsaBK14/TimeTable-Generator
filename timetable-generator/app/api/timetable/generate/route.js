import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/dbConnect";
import { generateTimetable } from "@/lib/timetableAlgorithm";

export async function GET() {
  try {
    await dbConnect();
    const timetable = await generateTimetable();
    return NextResponse.json({ success: true, data: timetable });
  } catch (error) {
    console.error("❌ Error generating timetable:", error);
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
