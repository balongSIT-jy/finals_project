import { useParams, useNavigate } from "react-router-dom";
import StudentForm from "../components/StudentForm";
import { getStudentById, updateStudent } from "../components/StudentService";

export default function EditPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const student = getStudentById(id!);

  if (!student) return <p>Not found</p>;

  return (
    <StudentForm
      initialData={student}
      onSubmit={(data) => {
        updateStudent(id!, data);
        navigate("/");
      }}
    />
  );
}