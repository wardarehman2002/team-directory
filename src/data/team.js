// Static team data — used to render the whole directory.
// Each member object contains every field the assignment requires:
// id, name, role, age, isAdmin, skills, address { city, country }

const team = [
  {
    id: 1,
    name: "Ayesha Khan",
    role: "React Developer",
    age: 24,
    isAdmin: true,
    skills: ["React", "JavaScript", "Tailwind CSS"],
    address: { city: "Lahore", country: "Pakistan" },
  },
  {
    id: 2,
    name: "Bilal Ahmed",
    role: "Backend Engineer",
    age: 27,
    isAdmin: true,
    skills: ["Node.js", "Express", "MongoDB"],
    address: { city: "Karachi", country: "Pakistan" },
  },
  {
    id: 3,
    name: "Sara Malik",
    role: "UI/UX Designer",
    age: 25,
    isAdmin: false,
    skills: ["Figma", "CSS", "Design Systems"],
    address: { city: "Islamabad", country: "Pakistan" },
  },
  {
    id: 4,
    name: "Hamza Tariq",
    role: "Full Stack Developer",
    age: 29,
    isAdmin: false,
    skills: ["React", "Node.js", "SQL"],
    address: { city: "Faisalabad", country: "Pakistan" },
  },
  {
    id: 5,
    name: "Zainab Fatima",
    role: "QA Engineer",
    age: 23,
    isAdmin: false,
    skills: ["Testing", "Cypress", "Jest"],
    address: { city: "Multan", country: "Pakistan" },
  },
  {
    id: 6,
    name: "Usman Raza",
    role: "DevOps Engineer",
    age: 30,
    isAdmin: false,
    skills: ["Docker", "AWS", "CI/CD"],
    address: { city: "Rawalpindi", country: "Pakistan" },
  },
  {
    id: 7,
    name: "Mahnoor Sheikh",
    role: "Product Manager",
    age: 28,
    isAdmin: false,
    skills: ["Agile", "Roadmapping", "Analytics"],
    address: { city: "Peshawar", country: "Pakistan" },
  },
];

export default team;
