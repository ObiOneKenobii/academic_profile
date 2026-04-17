// app/api/student_data/route.ts
import { sql } from "@/app/lib/db";

export async function GET() {
  try {
    const courses = await sql`SELECT * FROM Courses`;
    return Response.json(courses);
  } catch (error) {
    console.error("GET error:", error);
    return Response.json({ error: "Failed to fetch Courses" }, { status: 500 });
  }
}

export async function POST(req: Request) {  // ← Fix: must be uppercase POST
  try {
    const body = await req.json();
    const { Name, Description, Department} = body;

    await sql`
      INSERT INTO Courses (Name, Description, Department)
      VALUES (${Name}, ${Description}, ${Department})
    `;

    return Response.json({ message: "Course added successfully" });
  } catch (error) {
    console.error("POST error:", error);
    return Response.json({ error: "Failed to add Course" }, { status: 500 });
  }
}