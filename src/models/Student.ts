export interface Student {
    id: string;
    studentId: string;
    fullName: string;
    course: string;
    yearLevel: string;
    email: string;
    status: "enrolled" | "inactive";
  }