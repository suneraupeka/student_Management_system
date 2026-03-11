import { createContext, useContext, useState } from "react";

const AppContext = createContext(null);

const INITIAL_STUDENTS = [
  { id: 1, name: "Aisha Fernando",   email: "aisha@edu.lk",    phone: "071-234-5678", address: "12 Galle Rd, Colombo",      enrolled_date: "2024-01-15" },
  { id: 2, name: "Kasun Perera",     email: "kasun@edu.lk",    phone: "077-345-6789", address: "45 Kandy Rd, Kandy",        enrolled_date: "2024-02-10" },
  { id: 3, name: "Nimasha Silva",    email: "nimasha@edu.lk",  phone: "076-456-7890", address: "8 Negombo Rd, Gampaha",     enrolled_date: "2024-03-05" },
  { id: 4, name: "Tharindu Bandara", email: "tharindu@edu.lk", phone: "070-567-8901", address: "22 Main St, Matara",        enrolled_date: "2024-01-28" },
  { id: 5, name: "Sachini Rathnayake", email: "sachini@edu.lk", phone: "075-678-9012", address: "77 Lake Rd, Kurunegala",   enrolled_date: "2024-04-01" },
];

const INITIAL_MODULES = [
  { id: 1, module_name: "Web Development",   module_code: "WD101", description: "HTML, CSS, JavaScript fundamentals and responsive design", credits: 4, students: [1, 3] },
  { id: 2, module_name: "Database Systems",  module_code: "DB201", description: "SQL, MySQL schema design and NoSQL concepts",              credits: 3, students: [1, 2, 4] },
  { id: 3, module_name: "React & Node.js",   module_code: "RN301", description: "Full-stack JavaScript development with REST APIs",         credits: 5, students: [2, 3, 5] },
];

export function AppProvider({ children }) {
  const [students, setStudents] = useState(INITIAL_STUDENTS);
  const [modules,  setModules]  = useState(INITIAL_MODULES);

  // ── Student CRUD ──────────────────────────────────
  const addStudent = (data) =>
    setStudents(s => [...s, { ...data, id: Date.now() }]);

  const updateStudent = (id, data) =>
    setStudents(s => s.map(st => st.id === id ? { ...st, ...data } : st));

  const deleteStudent = (id) => {
    setStudents(s => s.filter(st => st.id !== id));
    setModules(m => m.map(mod => ({ ...mod, students: mod.students.filter(sid => sid !== id) })));
  };

  // ── Module CRUD ───────────────────────────────────
  const addModule = (data) =>
    setModules(m => [...m, { ...data, id: Date.now(), credits: Number(data.credits), students: [] }]);

  const updateModule = (id, data) =>
    setModules(m => m.map(mod => mod.id === id ? { ...mod, ...data, credits: Number(data.credits) } : mod));

  const deleteModule = (id) =>
    setModules(m => m.filter(mod => mod.id !== id));

  const assignStudents = (moduleId, studentIds) =>
    setModules(m => m.map(mod => mod.id === moduleId ? { ...mod, students: studentIds } : mod));

  return (
    <AppContext.Provider value={{
      students, modules,
      addStudent, updateStudent, deleteStudent,
      addModule,  updateModule,  deleteModule, assignStudents,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
