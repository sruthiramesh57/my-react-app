
import { useState, useEffect } from "react";
import api from "./services/api";

function App() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [course, setCourse] = useState("b.tech");
  const [editId, setEditId] = useState(null);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  // Fetch students
  async function fetchStudents() {
    try {
      const response = await api.get("/students");
      setStudents(response.data);
    } catch (error) {
      console.log("Error fetching students:", error);
    }
  }

  useEffect(() => {
    fetchStudents();
  }, []);

  // Add student
  async function addStudent() {
    if (name.trim() === "") {
      setError("Student name is required");
      return;
    }
    if(name.trim().length<3){
      setError("name must contain atleast 3 characters");
      return;
    }
    if(!/^[a-zA-Z]+$/.test(name.trim())){
      setError("name should contain only letters");
      return;
    }
      const isDuplicate= students.some(
        (student)=>
          student.name.toLowerCase()=== name.trim().toLowerCase()
      );
      if (isDuplicate)
      {
        setError("student name already exist");
        return;
      
    }
    if (course ===""){
      setError("please select a course");
      return;
    }
    setError("");

    const newStudent = {
      id: Date.now(),
      name: name.trim(),
      course: course
    };

    try {
      const response = await api.post("/students", newStudent);

      setStudents((prevStudents) => [
        ...prevStudents,
        response.data.student
      ]);

      setName("");
      setCourse("b.tech");

      alert("Student added successfully!");
    } catch (error) {
      console.log("Error adding student:", error);
      alert("Failed to add student");
    }
  }
  function updateStudent(id) {
    const student = students.find((s) => s.id === id);

    setEditId(id);
    setName(student.name);
    setCourse(student.course);
    setError("");
  }
  async function saveStudent() {
    if (name.trim() === "") {
      setError("Student name is required");
      return;
    }

    setError("");

    try {
      const response = await api.put(`/students/${editId}`, {
        name: name.trim(),
        course: course
      });

      setStudents((prevStudents) =>
        prevStudents.map((student) =>
          student.id === editId
            ? response.data.student
            : student
        )
      );

      setEditId(null);
      setName("");
      setCourse("b.tech");

      alert("Student updated successfully!");
    } catch (error) {
      console.log("Error updating student:", error);
      alert("Failed to update student");
    }
  }

  // Delete student
  async function deleteStudent(id) {
    try {
      await api.delete(`/students/${id}`);

      setStudents((prevStudents) =>
        prevStudents.filter((student) => student.id !== id)
      );

      alert("Student deleted successfully!");
    } catch (error) {
      console.log("Error deleting student:", error);
      alert("Failed to delete student");
    }
  }
  function cancelUpdate() {
    setEditId(null);
    setName("");
    setCourse("b.tech");
    setError("");
  }
  const filteredStudents = students.filter((student) => {
    const matchesCourse =
      filter === "all" || student.course === filter;

    const matchesSearch =
      student.name.toLowerCase().includes(search.toLowerCase());

    return matchesCourse && matchesSearch;
  });

  // Student counts
  const totalStudents = students.length;

  const btechCount = students.filter(
    (student) => student.course === "b.tech"
  ).length;

  const mtechCount = students.filter(
    (student) => student.course === "mtech"||student.course ==='m.tech'
  ).length;

  return (
    <div>
      <h1>Student Dashboard</h1>

      <p>Total Students: {totalStudents}</p>
      <p>B.Tech Students: {btechCount}</p>
      <p>M.Tech Students: {mtechCount}</p>

      <h3>{editId !== null ? "Update Student" : "Add Student"}</h3>

      <input
        type="text"
        placeholder="Enter student name"
        value={name}
        onChange={(e) => {
          setName(e.target.value);
          setError("");
        }}
      />

      {error && (
        <p style={{ color: "red" }}>
          {error}
        </p>
  
      )}
    
      <select
    
        onChange={(e) => { setCourse(e.target.value);
          setError("");
        }}
      >
        <option value="">select course</option>
        <option value="b.tech">B.Tech</option>
        <option value="mtech">M.Tech</option>
      </select>

      <button onClick={editId !== null ? saveStudent : addStudent}>
        {editId !== null ? "Save Changes" : "Add Student"}
      </button>

      {editId !== null && (
        <button onClick={cancelUpdate}>
          Cancel
        </button>
      )}

      <h3>Filter Courses</h3>

      <button onClick={() => setFilter("all")}>
        All Courses
      </button>

      <button onClick={() => setFilter("b.tech")}>
        B.Tech
      </button>

      <button onClick={() => setFilter("mtech")}>
        M.Tech
      </button>

      <h3>Search Student</h3>

      <input
        type="text"
        placeholder="Search student name"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <h2>Student List</h2>

      {filteredStudents.length === 0 ? (
        <p>No students found</p>
      ) : (
        filteredStudents.map((student) => (
          <div key={student.id}>
            <p>
              {student.name} - {student.course}
            </p>

            <button onClick={() => updateStudent(student.id)}>
              Update
            </button>

            <button onClick={() => deleteStudent(student.id)}>
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default App;
