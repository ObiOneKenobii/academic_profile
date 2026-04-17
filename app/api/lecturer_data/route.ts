// app/api/student_data/route.ts
import { sql } from "@/app/lib/db";

export async function GET() {
  try {
    const lecturers = await sql`SELECT * FROM LecturerData`;
    return Response.json(lecturers);
  } catch (error) {
    console.error("GET error:", error);
    return Response.json({ error: "Failed to fetch Lecturers" }, { status: 500 });
  }
}

export async function POST(req: Request) {  // ← Fix: must be uppercase POST
  try {
    const body = await req.json();
    const { Name, Title, Age} = body;

    await sql`
      INSERT INTO LecturerData (Name, Title, Age)
      VALUES (${Name}, ${Title}, ${Age})
    `;

    return Response.json({ message: "Lecturer added successfully" });
  } catch (error) {
    console.error("POST error:", error);
    return Response.json({ error: "Failed to add Lecturer" }, { status: 500 });
  }
}