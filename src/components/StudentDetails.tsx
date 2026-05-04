import type { Student } from "../models/Student";

export default function StudentDetails({ student }: { student: Student }) {
  return (
    <div className="container mt-4">
      <h2>Student Details</h2>
      <p><b>ID:</b> {student.studentId}</p>
      <p><b>Name:</b> {student.fullName}</p>
      <p><b>Course:</b> {student.course}</p>
      <p><b>Year:</b> {student.yearLevel}</p>
      <p><b>Email:</b> {student.email}</p>
      <p><b>Status:</b> {student.status}</p>
    </div>
  );
}