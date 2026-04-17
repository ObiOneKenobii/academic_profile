// app/api/student_data/route.ts
import { sql } from "@/app/lib/db";

export async function GET() {
  try {
    const students = await sql`SELECT * FROM StudentData`;
    return Response.json(students);
  } catch (error) {
    console.error("GET error:", error);
    return Response.json({ error: "Failed to fetch students" }, { status: 500 });
  }
}

export async function POST(req: Request) {  // ← Fix: must be uppercase POST
  try {
    const body = await req.json();
    const { studentname, matricNo, student_info } = body;

    await sql`
      INSERT INTO StudentData (studentname, matricNo, student_info)
      VALUES (${studentname}, ${matricNo}, ${student_info})
    `;

    return Response.json({ message: "Student added successfully" });
  } catch (error) {
    console.error("POST error:", error);
    return Response.json({ error: "Failed to add student" }, { status: 500 });
  }
}