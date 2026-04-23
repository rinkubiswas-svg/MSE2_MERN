export default function Navbar({ student, onLogout }) {
  return (
    <div className="nav-wrap glass">
      <div>
        <p className="eyebrow">Student Grievance Portal</p>
        <h2>Welcome, {student?.name || "Student"}</h2>
      </div>
      <button className="danger-btn" onClick={onLogout}>Logout</button>
    </div>
  );
}