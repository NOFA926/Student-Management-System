
import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  useNavigate,
  useParams,
} from "react-router-dom";

import {
  FiHome,
  FiUsers,
  FiUserPlus,
  FiInfo,
  FiMail,
  FiSearch,
  FiEdit2,
  FiTrash2,
  FiSun,
  FiMoon,
  FiBookOpen,
  FiCheckCircle,
  FiXCircle,
  FiGraduationCap,
  FiMenu,
  FiX,
} from "react-icons/fi";

import "./App.css";

const initialStudents = [
  {
    id: 1,
    name: "Ayesha Khan",
    email: "ayesha@test.com",
    course: "BS CS",
    semester: "5th",
    status: "Active",
  },
  {
    id: 2,
    name: "Ali Raza",
    email: "ali@test.com",
    course: "BS SE",
    semester: "4th",
    status: "Active",
  },
  {
    id: 3,
    name: "Sara Ahmed",
    email: "sara@test.com",
    course: "BS AI",
    semester: "3rd",
    status: "Inactive",
  },
  {
    id: 4,
    name: "Hassan Ali",
    email: "hassan@test.com",
    course: "BS CS",
    semester: "5th",
    status: "Active",
  },
];

function AppContent() {
  const [students, setStudents] = useState(() => {
    try {
      const saved = localStorage.getItem("studenthub_students");
      return saved !== null ? JSON.parse(saved) : initialStudents;
    } catch {
      return initialStudents;
    }
  });

  const [darkMode, setDarkMode] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem("studenthub_students", JSON.stringify(students));
  }, [students]);

  const addStudent = (student) => {
    setStudents((prev) => [
      ...prev,
      { ...student, id: Date.now() },
    ]);
  };

  const updateStudent = (updatedStudent) => {
    setStudents((prev) =>
      prev.map((student) =>
        student.id === updatedStudent.id
          ? updatedStudent
          : student
      )
    );
  };

  const deleteStudent = (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      setStudents((prev) =>
        prev.filter((student) => student.id !== id)
      );
    }
  };

  return (
    <BrowserRouter>
      <div className={`app-container ${darkMode ? "dark" : ""}`}>
        <Sidebar
          sidebarOpen={sidebarOpen}
          closeSidebar={() => setSidebarOpen(false)}
        />

        <main className="main-content">
          <header className="topbar">
            <button
              className="mobile-menu"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              {sidebarOpen ? <FiX /> : <FiMenu />}
            </button>

            <div className="top-search">
              <FiSearch />
              <span>Welcome to StudentHub</span>
            </div>

            <div className="topbar-right">
              <button
                className="theme-button"
                onClick={() => setDarkMode(!darkMode)}
                title="Change theme"
              >
                {darkMode ? <FiSun /> : <FiMoon />}
              </button>
              <div className="profile-avatar">A</div>
            </div>
          </header>

          <Routes>
            <Route
              path="/"
              element={<Dashboard students={students} />}
            />

            <Route
              path="/add-student"
              element={<StudentForm onSave={addStudent} />}
            />

            <Route
              path="/students"
              element={
                <AllStudents
                  students={students}
                  onDelete={deleteStudent}
                />
              }
            />

            <Route
              path="/edit/:id"
              element={
                <EditStudent
                  students={students}
                  onUpdate={updateStudent}
                />
              }
            />

            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

// SIDEBAR COMPONENT

function Sidebar({ sidebarOpen, closeSidebar }) {
  const menuItems = [
    { name: "Dashboard", path: "/", icon: <FiHome /> },
    { name: "Add Student", path: "/add-student", icon: <FiUserPlus /> },
    { name: "All Students", path: "/students", icon: <FiUsers /> },
    { name: "About", path: "/about", icon: <FiInfo /> },
    { name: "Contact", path: "/contact", icon: <FiMail /> },
  ];

  return (
    <>
      {sidebarOpen && (
        <div className="sidebar-overlay" onClick={closeSidebar}></div>
      )}

      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <div className="logo">
          <div className="logo-icon">
            <FiGraduationCap />
          </div>
          <h2>StudentHub</h2>
        </div>

        <p className="menu-heading">MAIN MENU</p>

        <nav className="sidebar-nav">
          {menuItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === "/"}
              onClick={closeSidebar}
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              {item.icon}
              <span>{item.name}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="online-profile">
            <div className="profile-avatar">A</div>
            <div>
              <h4>Admin</h4>
              <span><i></i> Online</span>
            </div>
          </div>
          <p className="sidebar-version">StudentHub v1.0</p>
        </div>
      </aside>
    </>
  );
}

// DASHBOARD COMPONENT

function Dashboard({ students }) {
  const navigate = useNavigate();

  const total = students.length;
  const active = students.filter(
    (student) => student.status === "Active"
  ).length;
  const inactive = total - active;

  return (
    <div className="page-content">
      <section className="hero-banner">
        <div className="hero-text">
          <h1>StudentHub</h1>
          <h3>Manage Students with Ease!</h3>
          <p>Organize student information in one place.</p>
          <button
            className="primary-button"
            onClick={() => navigate("/add-student")}
          >
            Add Student <span>→</span>
          </button>
        </div>

        <div className="hero-art">
          <FiGraduationCap />
          <div className="books">📚</div>
        </div>
      </section>

      <div className="stats-grid">
        <StatCard
          icon={<FiUsers />}
          number={total}
          label="Total Students"
          color="purple"
        />
        <StatCard
          icon={<FiCheckCircle />}
          number={active}
          label="Active"
          color="green"
        />
        <StatCard
          icon={<FiXCircle />}
          number={inactive}
          label="Inactive"
          color="red"
        />
      </div>

      <section className="table-section">
        <div className="section-heading">
          <h2>All Students</h2>
          <button
            className="primary-button small-button"
            onClick={() => navigate("/add-student")}
          >
            + Add Student
          </button>
        </div>

        <StudentTable
          students={students.slice(0, 5)}
          onDelete={() => {}}
        />

        <button
          className="view-all"
          onClick={() => navigate("/students")}
        >
          View All Students →
        </button>
      </section>
    </div>
  );
}

// STATISTICS CARD COMPONENT

function StatCard({ icon, number, label, color }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${color}`}>{icon}</div>
      <h2>{number}</h2>
      <p>{label}</p>
    </div>
  );
}

// STUDENT TABLE COMPONENT

function StudentTable({ students, onDelete }) {
  const navigate = useNavigate();

  if (students.length === 0) {
    return <div className="empty-state">No students found.</div>;
  }

  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Email</th>
            <th>Course</th>
            <th>Semester</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student, index) => (
            <tr key={student.id}>
              <td>{index + 1}</td>
              <td className="student-name">{student.name}</td>
              <td>{student.email}</td>
              <td>{student.course}</td>
              <td>{student.semester}</td>
              <td>
                <span
                  className={`status-badge ${
                    student.status === "Active"
                      ? "active-status"
                      : "inactive-status"
                  }`}
                >
                  {student.status}
                </span>
              </td>
              <td>
                <div className="action-buttons">
                  <button
                    className="edit-button"
                    title="Edit"
                    onClick={() => navigate(`/edit/${student.id}`)}
                  >
                    <FiEdit2 />
                  </button>

                  <button
                    className="delete-button"
                    title="Delete"
                    onClick={() => onDelete(student.id)}
                  >
                    <FiTrash2 />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ALL STUDENTS PAGE

function AllStudents({ students, onDelete }) {
  const [search, setSearch] = useState("");
  const [course, setCourse] = useState("All");
  const [status, setStatus] = useState("All");
  const navigate = useNavigate();

  const filteredStudents = students.filter((student) => {
    const matchesSearch =
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.email.toLowerCase().includes(search.toLowerCase());

    const matchesCourse =
      course === "All" || student.course === course;

    const matchesStatus =
      status === "All" || student.status === status;

    return matchesSearch && matchesCourse && matchesStatus;
  });

  return (
    <div className="page-content">
      <div className="page-title-row">
        <div>
          <h1>All Students</h1>
          <p>Manage and organize your student records.</p>
        </div>

        <button
          className="primary-button"
          onClick={() => navigate("/add-student")}
        >
          + Add Student
        </button>
      </div>

      <div className="filter-bar">
        <div className="search-box">
          <FiSearch />
          <input
            type="text"
            placeholder="Search students..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          value={course}
          onChange={(e) => setCourse(e.target.value)}
        >
          <option value="All">All Courses</option>
          <option value="BS CS">BS CS</option>
          <option value="BS SE">BS SE</option>
          <option value="BS AI">BS AI</option>
          <option value="BS IT">BS IT</option>
        </select>

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="All">All Status</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>

      <section className="table-section">
        <div className="section-heading">
          <h2>Student Records ({filteredStudents.length})</h2>
        </div>

        <StudentTable
          students={filteredStudents}
          onDelete={onDelete}
        />
      </section>
    </div>
  );
}

// ADD STUDENT FORM

function StudentForm({ onSave }) {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    course: "BS CS",
    semester: "1st",
    status: "Active",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
    alert("Student added successfully!");
    navigate("/students");
  };

  return (
    <div className="page-content">
      <div className="page-title-row">
        <div>
          <h1>Add Student</h1>
          <p>Enter student information below.</p>
        </div>
      </div>

      <form className="student-form" onSubmit={handleSubmit}>
        <div className="form-heading">
          <FiUserPlus />
          <h2>Student Information</h2>
        </div>

        <FormFields
          formData={formData}
          handleChange={handleChange}
        />

        <div className="form-actions">
          <button type="button" className="cancel-button" onClick={() => navigate("/students")}>
            Cancel
          </button>
          <button type="submit" className="primary-button">
            Save Student
          </button>
        </div>
      </form>
    </div>
  );
}

// SHARED FORM FIELDS COMPONENT

function FormFields({ formData, handleChange }) {
  return (
    <>
      <div className="form-group">
        <label>Student Name</label>
        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter full name"
          required
        />
      </div>

      <div className="form-group">
        <label>Email Address</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="example@email.com"
          required
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Course</label>
          <select
            name="course"
            value={formData.course}
            onChange={handleChange}
          >
            <option>BS CS</option>
            <option>BS SE</option>
            <option>BS AI</option>
            <option>BS IT</option>
          </select>
        </div>

        <div className="form-group">
          <label>Semester</label>
          <select
            name="semester"
            value={formData.semester}
            onChange={handleChange}
          >
            {[
              "1st", "2nd", "3rd", "4th",
              "5th", "6th", "7th", "8th"
            ].map((sem) => (
              <option key={sem}>{sem}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="form-group">
        <label>Status</label>
        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
        >
          <option>Active</option>
          <option>Inactive</option>
        </select>
      </div>
    </>
  );
}

// EDIT STUDENT PAGE

function EditStudent({ students, onUpdate }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const student = students.find(
    (item) => item.id === Number(id)
  );

  const [formData, setFormData] = useState(() => student || null);

  useEffect(() => {
    setFormData(student || null);
  }, [student]);

  if (!student || !formData) {
    return (
      <div className="page-content">
        <h2>Student not found.</h2>
        <button className="primary-button" onClick={() => navigate("/students")}>
          Back to Students
        </button>
      </div>
    );
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdate(formData);
    alert("Student updated successfully!");
    navigate("/students");
  };

  return (
    <div className="page-content">
      <div className="page-title-row">
        <div>
          <h1>Edit Student</h1>
          <p>Update student information.</p>
        </div>
      </div>

      <form className="student-form" onSubmit={handleSubmit}>
        <div className="form-heading">
          <FiEdit2 />
          <h2>Update Information</h2>
        </div>

        <FormFields
          formData={formData}
          handleChange={handleChange}
        />

        <div className="form-actions">
          <button
            type="button"
            className="cancel-button"
            onClick={() => navigate("/students")}
          >
            Cancel
          </button>
          <button type="submit" className="primary-button">
            Update Student
          </button>
        </div>
      </form>
    </div>
  );
}

// ABOUT PAGE

function About() {
  return (
    <div className="page-content">
      <div className="info-card">
        <div className="info-icon"><FiGraduationCap /></div>
        <h1>About StudentHub</h1>
        <p>
          StudentHub is a student management system developed using
          React JS. It helps administrators manage student records
          easily and efficiently.
        </p>
        <h3>Our Features</h3>
        <ul>
          <li>Add and manage student information.</li>
          <li>Update and delete student records.</li>
          <li>Search and filter students.</li>
          <li>View active and inactive student statistics.</li>
        </ul>
        <p className="about-footer">Developed as a BS Computer Science project.</p>
      </div>
    </div>
  );
}

// CONTACT PAGE

function Contact() {
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Your message has been recorded.");
    setMessage("");
  };

  return (
    <div className="page-content">
      <div className="page-title-row">
        <div>
          <h1>Contact Us</h1>
          <p>We would love to hear from you.</p>
        </div>
      </div>

      <form className="student-form" onSubmit={handleSubmit}>
        <div className="form-heading">
          <FiMail />
          <h2>Send a Message</h2>
        </div>

        <div className="form-group">
          <label>Your Message</label>
          <textarea
            rows="6"
            placeholder="Write your message here..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="primary-button">
          Send Message
        </button>
      </form>
    </div>
  );
}

function App() {
  return <AppContent />;
}

export default App;
