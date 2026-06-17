import { dbConnect } from "@/lib/dbConnect";
import Professor from "@/models/Professor";

export async function GET() {
  await dbConnect();

  const professors = await Professor.find();
  return Response.json({ success: true, data: professors });
}
