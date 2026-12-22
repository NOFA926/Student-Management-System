
import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  useNavigate,
  useParams,
  Navigate,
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
  FiMenu,
  FiX,
  FiMoon,
  FiSun,
  FiBookOpen,
  FiCheckCircle,
  FiXCircle,
  FiUser,
} from "react-icons/fi";

import "./App.css";

const initialStudents = [
  { id: 1, name: "Ayesha Khan", email: "ayesha@gmail.com", course: "Computer Science", semester: "5th", status: "Active" },
  { id: 2, name: "Ali Raza", email: "ali@gmail.com", course: "Software Engineering", semester: "4th", status: "Active" },
  { id: 3, name: "Sara Ahmed", email: "sara@gmail.com", course: "Information Technology", semester: "3rd", status: "Inactive" },
  { id: 4, name: "Hassan Ali", email: "hassan@gmail.com", course: "Computer Science", semester: "6th", status: "Active" },
];

const menuItems = [
  { name: "Dashboard", path: "/", icon: FiHome },
  { name: "Add Student", path: "/add-student", icon: FiUserPlus },
  { name: "All Students", path: "/students", icon: FiUsers },
  { name: "About", path: "/about", icon: FiInfo },
  { name: "Contact", path: "/contact", icon: FiMail },
];

function Sidebar({ closeMenu }) {
  const navigate = useNavigate();

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon"><FiBookOpen /></div>
        <h2>StudentHub</h2>
      </div>

      <p className="menu-label">MAIN MENU</p>

      <nav>
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
              onClick={closeMenu}
            >
              <Icon />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <button
          className="profile-small"
          onClick={() => {
            navigate("/admin");
            closeMenu();
          }}
        >
          <div className="avatar">N</div>
          <div className="profile-info">
            <strong>Admin User</strong>
            <small>Administrator</small>
          </div>
          <FiUser />
        </button>
      </div>
    </aside>
  );
}

function Layout({ children, darkMode, setDarkMode }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className={`app-layout ${darkMode ? "dark" : "light"}`}>
      {menuOpen && (
        <div
          className="mobile-overlay"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <div className={`sidebar-wrapper ${menuOpen ? "show" : ""}`}>
        <button
          className="mobile-close"
          onClick={() => setMenuOpen(false)}
        >
          <FiX />
        </button>
        <Sidebar closeMenu={() => setMenuOpen(false)} />
      </div>

      <main className="main-area">
        <header className="topbar">
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(true)}
          >
            <FiMenu />
          </button>

          <div className="topbar-heading">
            <h3>Student Management System</h3>
            <p>Welcome back, Admin!</p>
          </div>

          <button
            className="theme-btn"
            onClick={() => setDarkMode((previous) => !previous)}
            title="Change Theme"
          >
            {darkMode ? <FiSun /> : <FiMoon />}
          </button>
        </header>

        <div className="page-content">{children}</div>

        <footer>© 2026 StudentHub. All rights reserved.</footer>
      </main>
    </div>
  );
}

function StudentTable({ students, deleteStudent }) {
  const navigate = useNavigate();

  return (
    <div className="table-scroll">
      <table>
        <thead>
          <tr>
            <th>Student Name</th>
            <th>Email</th>
            <th>Course</th>
            <th>Semester</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.length === 0 ? (
            <tr>
              <td colSpan="6" className="empty">No students found.</td>
            </tr>
          ) : (
            students.map((student) => (
              <tr key={student.id}>
                <td>
                  <div className="student-name">
                    <div className="student-avatar">
                      {student.name.charAt(0).toUpperCase()}
                    </div>
                    <strong>{student.name}</strong>
                  </div>
                </td>
                <td>{student.email}</td>
                <td>{student.course}</td>
                <td>{student.semester}</td>
                <td>
                  <span className={`status ${student.status.toLowerCase()}`}>
                    {student.status}
                  </span>
                </td>
                <td>
                  <div className="action-buttons">
                    <button
                      className="edit-btn"
                      title="Edit Student"
                      onClick={() => navigate(`/edit-student/${student.id}`)}
                    >
                      <FiEdit2 />
                    </button>
                    <button
                      className="delete-btn"
                      title="Delete Student"
                      onClick={() => deleteStudent(student.id)}
                    >
                      <FiTrash2 />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

function Dashboard({ students, deleteStudent }) {
  const navigate = useNavigate();
  const active = students.filter((s) => s.status === "Active").length;
  const inactive = students.filter((s) => s.status === "Inactive").length;

  return (
    <>
      <section className="welcome-banner">
        <div>
          <span className="welcome-tag">STUDENT MANAGEMENT</span>
          <h1>Welcome to StudentHub!</h1>
          <p>
            Manage your students, track their information and keep everything organized.
          </p>
          <button
            className="primary-btn"
            onClick={() => navigate("/add-student")}
          >
            <FiUserPlus /> Add New Student
          </button>
        </div>
        <div className="banner-icon"><FiBookOpen /></div>
      </section>

      <h2 className="section-heading">Dashboard Overview</h2>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon purple"><FiUsers /></div>
          <div><p>Total Students</p><h2>{students.length}</h2></div>
        </div>
        <div className="stat-card">
          <div className="stat-icon green"><FiCheckCircle /></div>
          <div><p>Active Students</p><h2>{active}</h2></div>
        </div>
        <div className="stat-card">
          <div className="stat-icon orange"><FiXCircle /></div>
          <div><p>Inactive Students</p><h2>{inactive}</h2></div>
        </div>
      </div>

      <section className="table-section">
        <div className="section-title-row">
          <div>
            <h2>Recent Students</h2>
            <p>Recently added student records</p>
          </div>
          <button className="outline-btn" onClick={() => navigate("/students")}>
            View All
          </button>
        </div>
        <StudentTable
          students={students.slice(0, 5)}
          deleteStudent={deleteStudent}
        />
      </section>
    </>
  );
}

function StudentsPage({ students, deleteStudent }) {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [course, setCourse] = useState("All");
  const [status, setStatus] = useState("All");

  const filtered = students.filter((student) => {
    const matchesSearch =
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.email.toLowerCase().includes(search.toLowerCase());

    return (
      matchesSearch &&
      (course === "All" || student.course === course) &&
      (status === "All" || student.status === status)
    );
  });

  return (
    <section className="table-section full-table">
      <div className="section-title-row">
        <div>
          <h2>All Students</h2>
          <p>Manage all student records here.</p>
        </div>
        <button className="primary-btn" onClick={() => navigate("/add-student")}>
          <FiUserPlus /> Add Student
        </button>
      </div>

      <div className="filters">
        <div className="search-box">
          <FiSearch />
          <input
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select value={course} onChange={(e) => setCourse(e.target.value)}>
          <option value="All">All Courses</option>
          <option>Computer Science</option>
          <option>Software Engineering</option>
          <option>Information Technology</option>
        </select>

        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="All">All Status</option>
          <option>Active</option>
          <option>Inactive</option>
        </select>
      </div>

      <StudentTable students={filtered} deleteStudent={deleteStudent} />
      <p className="record-count">Showing {filtered.length} student record(s)</p>
    </section>
  );
}

function StudentForm({ students, saveStudent }) {
  const navigate = useNavigate();
  const { id } = useParams();
  const existing = students.find((s) => s.id === Number(id));

  const [form, setForm] = useState({
    name: existing?.name || "",
    email: existing?.email || "",
    course: existing?.course || "Computer Science",
    semester: existing?.semester || "1st",
    status: existing?.status || "Active",
  });

  useEffect(() => {
    if (existing) {
      setForm({
        name: existing.name,
        email: existing.email,
        course: existing.course,
        semester: existing.semester,
        status: existing.status,
      });
    }
  }, [id]);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    saveStudent({ ...form, id: existing?.id || Date.now() });
    navigate("/students");
  }

  if (id && !existing) {
    return (
      <div className="info-card">
        <h2>Student not found.</h2>
        <button className="primary-btn" onClick={() => navigate("/students")}>
          Back to Students
        </button>
      </div>
    );
  }

  return (
    <section className="form-section">
      <h2>{id ? "Edit Student" : "Add New Student"}</h2>
      <p>{id ? "Update student information." : "Enter the details to register a new student."}</p>

      <form className="student-form" onSubmit={handleSubmit}>
        <label>Student Name</label>
        <input name="name" value={form.name} onChange={handleChange} placeholder="Enter full name" required />

        <label>Email Address</label>
        <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="Enter email address" required />

        <label>Course</label>
        <select name="course" value={form.course} onChange={handleChange}>
          <option>Computer Science</option>
          <option>Software Engineering</option>
          <option>Information Technology</option>
        </select>

        <label>Semester</label>
        <select name="semester" value={form.semester} onChange={handleChange}>
          {["1st", "2nd", "3rd", "4th", "5th", "6th", "7th", "8th"].map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>

        <label>Status</label>
        <select name="status" value={form.status} onChange={handleChange}>
          <option>Active</option>
          <option>Inactive</option>
        </select>

        <div className="form-actions">
          <button type="button" className="cancel-btn" onClick={() => navigate("/students")}>
            Cancel
          </button>
          <button type="submit" className="primary-btn">
            {id ? "Update Student" : "Save Student"}
          </button>
        </div>
      </form>
    </section>
  );
}

function About() {
  return (
    <section className="info-card">
      <div className="info-icon"><FiBookOpen /></div>
      <h2>About StudentHub</h2>
      <p>
        StudentHub is a student management system designed to make student record management simple and organized.
      </p>
      <p>
        It allows administrators to add, view, edit, delete, search and filter student records.
      </p>
      <h3>Our Features</h3>
      <ul>
        <li>Student dashboard and statistics</li>
        <li>Add, edit and delete student records</li>
        <li>Search and filter students</li>
        <li>Responsive and user-friendly interface</li>
      </ul>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSent(true);
    e.target.reset();
  }

  return (
    <section className="form-section">
      <h2>Contact Us</h2>
      <p>Have a question? Send us a message.</p>

      {sent && <div className="success-message">Your message has been submitted!</div>}

      <form className="student-form" onSubmit={handleSubmit}>
        <label>Your Name</label>
        <input placeholder="Enter your name" required />

        <label>Email Address</label>
        <input type="email" placeholder="Enter your email" required />

        <label>Message</label>
        <textarea placeholder="Write your message..." rows="5" required />

        <button className="primary-btn" type="submit">Send Message</button>
      </form>
    </section>
  );
}

function AdminProfile() {
  const navigate = useNavigate();

  return (
    <section className="admin-page">
      <div className="admin-profile-card">
        <div className="admin-header">
          <div className="admin-avatar">N</div>
          <h2>Admin Profile</h2>
          <p>Manage your administrator information</p>
          <span className="admin-badge">
            <FiCheckCircle /> Administrator Account
          </span>
        </div>

        <div className="admin-details">
          <div className="admin-detail-item">
            <div className="detail-icon"><FiUser /></div>
            <div><small>Full Name</small><strong>Admin User</strong></div>
          </div>

          <div className="admin-detail-item">
            <div className="detail-icon"><FiMail /></div>
            <div><small>Email Address</small><strong>admin@studenthub.com</strong></div>
          </div>

          <div className="admin-detail-item">
            <div className="detail-icon"><FiCheckCircle /></div>
            <div><small>Account Role</small><strong>Administrator</strong></div>
          </div>

          <div className="admin-detail-item">
            <div className="detail-icon"><FiBookOpen /></div>
            <div><small>Application</small><strong>StudentHub</strong></div>
          </div>
        </div>

        <div className="admin-footer">
          <button className="primary-btn" onClick={() => navigate("/")}>
            <FiHome /> Back to Dashboard
          </button>
        </div>
      </div>
    </section>
  );
}

function AppContent() {
  const [students, setStudents] = useState(() => {
    try {
      const saved = localStorage.getItem("studenthub-students");
      return saved ? JSON.parse(saved) : initialStudents;
    } catch {
      return initialStudents;
    }
  });

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("studenthub-theme") === "dark";
  });

  useEffect(() => {
    localStorage.setItem("studenthub-students", JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem("studenthub-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  function saveStudent(student) {
    setStudents((previous) => {
      const exists = previous.some((s) => s.id === student.id);
      return exists
        ? previous.map((s) => s.id === student.id ? student : s)
        : [...previous, student];
    });
  }

  function deleteStudent(id) {
    if (window.confirm("Are you sure you want to delete this student?")) {
      setStudents((previous) => previous.filter((s) => s.id !== id));
    }
  }

  return (
    <Layout darkMode={darkMode} setDarkMode={setDarkMode}>
      <Routes>
        <Route path="/" element={<Dashboard students={students} deleteStudent={deleteStudent} />} />
        <Route path="/add-student" element={<StudentForm students={students} saveStudent={saveStudent} />} />
        <Route path="/students" element={<StudentsPage students={students} deleteStudent={deleteStudent} />} />
        <Route path="/edit-student/:id" element={<StudentForm students={students} saveStudent={saveStudent} />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/admin" element={<AdminProfile />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
