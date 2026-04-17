import StudentProfileCard from "@/app/component/StudentProfileCard";
import LecturerProfileCard from "@/app/component/LecturerProfileCard";
import CourseCard from "@/app/component/CourseCard";
import { sql } from "@/app/lib/db";

export default async function Home() {
  let students: any[] = [];
  let lecturers: any[] = [];
  let courses: any[] = [];

  try {
    students = await sql`SELECT * FROM "StudentData"`;
  } catch (error) {
    console.error("Failed to load students:", error);
  }

  try {
    lecturers = await sql`SELECT * FROM "LecturerData"`;
  } catch (error) {
    console.error("Failed to load lecturers:", error);
  }

  try {
    courses = await sql`SELECT * FROM "Courses"`;
  } catch (error) {
    console.error("Failed to load courses:", error);
  }

  return (
    <div className="container mx-auto p-4">

      {/* Students Section */}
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

      {/* Lecturers Section */}
      <h1 className="text-2xl font-bold mt-10 mb-4">Lecturer Profiles</h1>
      {lecturers.length === 0 ? (
        <p className="text-gray-500">No lecturers found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {lecturers.map((lecturer: any) => (
            <LecturerProfileCard
              key={lecturer.Name}
              Name={lecturer.Name}
              Title={lecturer.Title}
              Age={lecturer.Age}
            />
          ))}
        </div>
      )}

      {/* Courses Section */}
      <h1 className="text-2xl font-bold mt-10 mb-4">Courses</h1>
      {courses.length === 0 ? (
        <p className="text-gray-500">No courses found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {courses.map((course: any) => (
            <CourseCard
              key={course.id}
              {...course}
            />
          ))}
        </div>
      )}

    </div>
  );
}