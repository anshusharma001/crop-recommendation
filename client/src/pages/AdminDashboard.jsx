import { useEffect, useState } from "react";
import axios from "axios";
import "./AdminDashboard.css";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

const getCropName = (p) =>
  p?.recommended ||
  p?.crop ||
  p?.recommendedCrop ||
  p?.prediction ||
  p?.label ||
  "N/A";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalPredictions: 0,
    topCrops: [],
  });
  const [users, setUsers] = useState([]);
  const [predictions, setPredictions] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");
  const headers = { Authorization: `Bearer ${token}` };

  const loadDashboardData = async () => {
    setLoading(true);
    setError("");
    try {
      const [statsRes, usersRes, predsRes] = await Promise.all([
        axios.get(`${API_BASE}/api/admin/stats`, { headers }),
        axios.get(`${API_BASE}/api/admin/users`, { headers }),
        axios.get(`${API_BASE}/api/admin/predictions`, { headers }),
      ]);
      setStats(statsRes.data);
      setUsers(usersRes.data);
      setPredictions(predsRes.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load admin data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  const handleRoleChange = async (userId, nextRole) => {
    try {
      await axios.patch(
        `${API_BASE}/api/admin/users/${userId}/role`,
        { role: nextRole },
        { headers },
      );
      setUsers((prev) =>
        prev.map((u) => (u._id === userId ? { ...u, role: nextRole } : u)),
      );
    } catch (err) {
      alert(err.response?.data?.message || "Could not update role");
    }
  };

  const handleDeleteUser = async (userId) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    try {
      await axios.delete(`${API_BASE}/api/admin/users/${userId}`, { headers });
      setUsers((prev) => prev.filter((u) => u._id !== userId));
      setStats((prev) => ({
        ...prev,
        totalUsers: Math.max(0, prev.totalUsers - 1),
      }));
    } catch (err) {
      alert(err.response?.data?.message || "Could not delete user");
    }
  };

  const handleDeletePrediction = async (predId) => {
    if (!window.confirm("Delete this prediction record?")) return;
    try {
      await axios.delete(`${API_BASE}/api/admin/predictions/${predId}`, {
        headers,
      });
      setPredictions((prev) => prev.filter((p) => p._id !== predId));
      setStats((prev) => ({
        ...prev,
        totalPredictions: Math.max(0, prev.totalPredictions - 1),
      }));
    } catch (err) {
      alert(err.response?.data?.message || "Could not delete prediction");
    }
  };

  const filteredPredictions = predictions.filter((p) => {
    const cropName = getCropName(p).toLowerCase();
    const userEmail = (p.user?.email || "").toLowerCase();
    const q = searchTerm.toLowerCase();
    return cropName.includes(q) || userEmail.includes(q);
  });

  if (loading)
    return <div className="admin-wrap">Loading Admin Dashboard...</div>;
  if (error) return <div className="admin-wrap admin-error">{error}</div>;

  return (
    <div className="admin-wrap">
      <div className="admin-header">
        <h1>Admin Dashboard</h1>
        <button onClick={loadDashboardData} className="admin-btn">
          Refresh
        </button>
      </div>

      <div className="admin-tabs">
        {["overview", "users", "predictions"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`admin-tab ${activeTab === tab ? "active" : ""}`}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === "overview" && (
        <div>
          <div className="admin-stats-grid">
            <div className="admin-card">
              <p className="admin-card-label">Total Users</p>
              <p className="admin-card-value">{stats.totalUsers}</p>
            </div>
            <div className="admin-card">
              <p className="admin-card-label">Total Predictions</p>
              <p className="admin-card-value">{stats.totalPredictions}</p>
            </div>
          </div>

          <div className="admin-card">
            <h2>Top Recommended Crops</h2>
            {stats.topCrops.length === 0 ? (
              <p className="admin-card-label">No prediction data yet.</p>
            ) : (
              <ul className="admin-crop-list">
                {stats.topCrops.map((item) => (
                  <li key={item.crop} className="admin-crop-item">
                    <strong>{item.crop}</strong>
                    <span>{item.count} predictions</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}

      {activeTab === "users" && (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id}>
                  <td>{u.name || "—"}</td>
                  <td>{u.email}</td>
                  <td>
                    <select
                      value={u.role || "user"}
                      onChange={(e) => handleRoleChange(u._id, e.target.value)}
                      className="admin-select"
                    >
                      <option value="user">user</option>
                      <option value="admin">admin</option>
                    </select>
                  </td>
                  <td>
                    <button
                      onClick={() => handleDeleteUser(u._id)}
                      className="admin-btn-danger"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === "predictions" && (
        <div>
          <input
            type="text"
            placeholder="Search by crop or user email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="admin-search"
          />

          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Crop</th>
                  <th>User</th>
                  <th>Created At</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredPredictions.map((p) => (
                  <tr key={p._id}>
                    <td>
                      <strong>{getCropName(p)}</strong>
                    </td>
                    <td>{p.user?.email || "Guest / Unknown"}</td>
                    <td>
                      {p.createdAt
                        ? new Date(p.createdAt).toLocaleString()
                        : "—"}
                    </td>
                    <td>
                      <button
                        onClick={() => handleDeletePrediction(p._id)}
                        className="admin-btn-danger"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
