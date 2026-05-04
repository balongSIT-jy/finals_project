import { useEffect, useState } from "react";

import { getStudents, deleteStudent } from "../components/StudentService";
import StudentList from "../components/StudentList";

export default function ListPage() {
  const [students, setStudents] = useState<any[]>([]);

  const load = () => setStudents(getStudents());

  useEffect(() => {
    load();
  }, []);

  return <StudentList students={students} onDelete={(id) => { deleteStudent(id); load(); }} />;
}