import { useState } from "react";
import type { Student } from "../models/Student";

interface Props {
  onSubmit: (student: Student) => void;
  initialData?: Student;
}

export default function StudentForm({ onSubmit, initialData }: Props) {
  const [student, setStudent] = useState<Student>(
    initialData || {
      id: Date.now().toString(),
      studentId: "",
      fullName: "",
      course: "",
      yearLevel: "",
      email: "",
      status: "enrolled",
    }
  );

  const handleChange = (e: any) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  return (
    <form
      className="container mt-4"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(student);
      }}
    >
      <h2>Student Form</h2>

      <input name="studentId" className="form-control mb-2" placeholder="Student ID" onChange={handleChange} value={student.studentId}/>
      <input name="fullName" className="form-control mb-2" placeholder="Full Name" onChange={handleChange} value={student.fullName}/>
      <input name="course" className="form-control mb-2" placeholder="Course" onChange={handleChange} value={student.course}/>
      <input name="yearLevel" className="form-control mb-2" placeholder="Year Level" onChange={handleChange} value={student.yearLevel}/>
      <input name="email" className="form-control mb-2" placeholder="Email" onChange={handleChange} value={student.email}/>

      <select name="status" className="form-control mb-2" onChange={handleChange} value={student.status}>
        <option value="enrolled">Enrolled</option>
        <option value="inactive">Inactive</option>
      </select>

      <button className="btn btn-success">Submit</button>
    </form>
  );
}