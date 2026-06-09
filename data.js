// In-memory student data store (shared across routes)
const students = [
  {
    id: 1,
    name: "Lina Marzouqi",
    matric: "B21CS0034",
    course: "Computer Science",
    gpa: 3.91,
  },
  {
    id: 2,
    name: "Tariq Osman",
    matric: "B21CS0057",
    course: "Information Technology",
    gpa: 3.55,
  },
  {
    id: 3,
    name: "Yasmin Khalil",
    matric: "B21CS0082",
    course: "Cybersecurity",
    gpa: 3.2,
  },
  {
    id: 4,
    name: "Faris Al-Amin",
    matric: "B21CS0101",
    course: "Software Engineering",
    gpa: 3.75,
  },
];

let nextId = 5;

module.exports = { students, getNextId: () => nextId++ };
