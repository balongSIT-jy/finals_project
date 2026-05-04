import type { Student } from "../models/Student";

const STORAGE_KEY = "students";

const getAll = (): Student[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

const saveAll = (students: Student[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
};

export const getStudents = () => getAll();

export const getStudentById = (id: string) =>
  getAll().find((s) => s.id === id);

export const createStudent = (student: Student) => {
  const students = getAll();
  students.push(student);
  saveAll(students);
};

export const updateStudent = (id: string, updated: Student) => {
  const students = getAll().map((s) =>
    s.id === id ? updated : s
  );
  saveAll(students);
};

export const deleteStudent = (id: string) => {
  const students = getAll().filter((s) => s.id !== id);
  saveAll(students);
};