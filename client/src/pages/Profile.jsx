import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { updateProfile, getHistory } from "../services/api";

export default function Profile() {
  const { user, updateUser } = useAuth();
  const [form, setForm] = useState({
    name: user.name, phone: user.phone || "", location: user.location || "",
  });
  const [msg, setMsg] = useState("");
  const [history, setHistory] = useState([]);

  useEffect(() => {
    getHistory().then((r) => setHistory(r.data)).catch(() => {});
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      const { data } = await updateProfile(form);
      updateUser(data);
      setMsg("Profile updated ✔");
    } catch {
      setMsg("Update failed");
    }
  };

  return (
    <div className="page narrow">
      <h1>My Profile</h1>
      <form onSubmit={handleSave} className="stack panel">
        <label>Email<input value={user.email} disabled /></label>
        <label>Name
          <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </label>
        <label>Phone
          <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        </label>
        <label>Location
          <input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
        </label>
        <button className="btn">Save</button>
        {msg && <p className="success">{msg}</p>}
      </form>

      <div className="panel" style={{ marginTop: 20 }}>
        <h3>My prediction history</h3>
        {history.length === 0 && <p className="muted">No predictions yet.</p>}
        {history.map((h) => (
          <p key={h._id} className="hist">
            <b>{h.recommended}</b> · N{h.input.N} P{h.input.P} K{h.input.K} · {new Date(h.createdAt).toLocaleDateString()}
          </p>
        ))}
      </div>
    </div>
  );
}