import { useNavigate } from "react-router-dom";
import StudentForm from "../components/StudentForm";
import { createStudent } from "../components/StudentService";

export default function CreatePage() {
  const navigate = useNavigate();

  return (
    <StudentForm
      onSubmit={(data) => {
        createStudent(data);
        navigate("/");
      }}
    />
  );
}