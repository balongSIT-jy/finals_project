import { useParams } from "react-router-dom";
import { getStudentById } from "../components/StudentService";
import StudentDetails from "../components/StudentDetails";

export default function DetailsPage() {
  const { id } = useParams();
  const student = getStudentById(id!);

  if (!student) return <p>Not found</p>;

  return <StudentDetails student={student} />;
}