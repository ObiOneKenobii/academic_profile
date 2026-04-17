import StudentProfileCard from "@/app/component/StudentProfileCard";
import { sql } from "@/app/lib/db";

export default async function Home() {
  let students: any[] = [];

  try {
    students = await sql`SELECT * FROM "StudentData"`;
  } catch (error) {
    console.error("Failed to load students:", error);
  }



try {
  students = await sql`SELECT * FROM "StudentData"`;
  console.log("Raw DB result:", students); // Check your terminal output
} catch (error) {
  console.error("DB Error:", error); // Check what the actual error is
}

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Student Profiles</h1>

      {students.length === 0 ? (
        <p className="text-gray-500">No students found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {students.map((student: any) => (
            <StudentProfileCard
              key={student.matricNo}
              studentname={student.studentname}
              matricNo={student.matricNo}
              student_info={student.student_info}
            />
          ))}
        </div>
      )}
    </div>
  );
}  