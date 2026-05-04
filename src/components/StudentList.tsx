import type { Student } from "../models/Student";
import { Link } from "react-router-dom";

interface Props {
  students: Student[];
  onDelete: (id: string) => void;
}

export default function StudentList({ students, onDelete }: Props) {
  return (
<div className="container mt-4">
  <div className="card shadow-lg border-0">
    <div className="card-body">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3 className="fw-bold">Student List</h3>
        <Link to="/create" className="btn btn-success">
          + Add Student
        </Link>
      </div>

      <table className="table table-hover align-middle">
        <thead className="table-dark">
          <tr>
            <th>Name</th>
            <th>Course</th>
            <th>Year</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td className="fw-semibold">{s.fullName}</td>
              <td>{s.course}</td>
              <td>{s.yearLevel}</td>

              <td>
                <span
                  className={`badge ${
                    s.status === "enrolled"
                      ? "bg-success"
                      : "bg-secondary"
                  }`}
                >
                  {s.status}
                </span>
              </td>

              <td>
                <Link to={`/student/${s.id}`} className="btn btn-info btn-sm me-2">
                  View
                </Link>
                <Link to={`/edit/${s.id}`} className="btn btn-warning btn-sm me-2">
                  Edit
                </Link>
                <button
                  onClick={() => onDelete(s.id)}
                  className="btn btn-danger btn-sm"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
</div>
  );
}