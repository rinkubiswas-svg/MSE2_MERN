import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import Navbar from "../components/Navbar";
import GrievanceForm from "../components/GrievanceForm";
import GrievanceList from "../components/GrievanceList";
import SearchBar from "../components/SearchBar";
import Loader from "../components/Loader";

export default function Dashboard() {
  const [student, setStudent] = useState(null);
  const [grievances, setGrievances] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [editingItem, setEditingItem] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const stats = useMemo(() => {
    const total = grievances.length;
    const pending = grievances.filter((g) => g.status === "Pending").length;
    const resolved = grievances.filter((g) => g.status === "Resolved").length;
    return { total, pending, resolved };
  }, [grievances]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("student");
    navigate("/login");
  };

  const fetchProfile = async () => {
    try {
      const res = await API.get("/profile");
      setStudent(res.data);
    } catch (err) {
      handleLogout();
    }
  };

  const fetchGrievances = async () => {
    try {
      setLoading(true);
      const res = await API.get("/grievances");
      setGrievances(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch grievances.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
    fetchGrievances();
  }, []);

  const handleSubmit = async (formData) => {
    try {
      setError("");
      setMessage("");

      if (editingItem) {
        await API.put(`/grievances/${editingItem._id}`, formData);
        setMessage("Grievance updated successfully.");
        setEditingItem(null);
      } else {
        await API.post("/grievances", formData);
        setMessage("Grievance submitted successfully.");
      }

      fetchGrievances();
    } catch (err) {
      setError(err.response?.data?.message || "Operation failed.");
    }
  };

  const handleDelete = async (id) => {
    try {
      setError("");
      setMessage("");
      await API.delete(`/grievances/${id}`);
      setMessage("Grievance deleted successfully.");
      fetchGrievances();
    } catch (err) {
      setError(err.response?.data?.message || "Delete failed.");
    }
  };

  const handleSearch = async () => {
    try {
      setError("");
      setMessage("");

      if (!search.trim()) {
        fetchGrievances();
        return;
      }

      const res = await API.get(`/grievances/search?title=${search}`);
      setGrievances(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Search failed.");
    }
  };

  const handleReset = () => {
    setSearch("");
    setEditingItem(null);
    setMessage("");
    setError("");
    fetchGrievances();
  };

  return (
    <div className="dashboard-page">
      <div className="dashboard-bg"></div>

      <div className="dashboard-shell">
        <Navbar student={student} onLogout={handleLogout} />

        <section className="stats-grid">
          <div className="glass stat-card">
            <p>Total Complaints</p>
            <h2>{stats.total}</h2>
          </div>

          <div className="glass stat-card">
            <p>Pending</p>
            <h2>{stats.pending}</h2>
          </div>

          <div className="glass stat-card">
            <p>Resolved</p>
            <h2>{stats.resolved}</h2>
          </div>
        </section>

        {message && <div className="success-box">{message}</div>}
        {error && <div className="error-box">{error}</div>}

        <div className="dashboard-grid">
          <div>
            <GrievanceForm
              onSubmit={handleSubmit}
              editingItem={editingItem}
              cancelEdit={() => setEditingItem(null)}
            />
          </div>

          <div>
            <SearchBar
              value={search}
              onChange={setSearch}
              onSearch={handleSearch}
              onReset={handleReset}
            />
          </div>
        </div>

        <section className="list-section">
          <div className="section-head row-between">
            <div>
              <p className="eyebrow">Your Complaints</p>
              <h3>Manage all grievances</h3>
            </div>
          </div>

          {loading ? (
            <Loader />
          ) : (
            <GrievanceList
              grievances={grievances}
              onEdit={setEditingItem}
              onDelete={handleDelete}
            />
          )}
        </section>
      </div>
    </div>
  );
}