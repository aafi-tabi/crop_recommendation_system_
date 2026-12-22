import { useEffect, useState } from "react";
import { api } from "../api";

export default function Admin() {
  const [tab, setTab] = useState("users");
  return (
    <>
      <div className="tabs">
        <button className={tab === "users" ? "" : "secondary"} onClick={() => setTab("users")}>Users</button>
        <button className={tab === "crops" ? "" : "secondary"} onClick={() => setTab("crops")}>Crops</button>
      </div>
      {tab === "users" ? <Users /> : <Crops />}
    </>
  );
}

function Users() {
  const [users, setUsers] = useState(null);
  const [error, setError] = useState("");

  const load = () => api("/admin/users").then(setUsers).catch((e) => setError(e.message));
  useEffect(() => { load(); }, []);

  async function changeRole(id, role) {
    setError("");
    try { await api(`/admin/users/${id}/role`, "PUT", { role }); await load(); } catch (e) { setError(e.message); }
  }
  async function remove(id) {
    if (!window.confirm("Delete this user?")) return;
    setError("");
    try { await api(`/admin/users/${id}`, "DELETE"); await load(); } catch (e) { setError(e.message); }
  }

  return (
    <div className="card">
      <h2>Users</h2>
      {error && <div className="error">{error}</div>}
      {users === null && !error && <p className="hint">Loading...</p>}
      {users && (
        <div className="table-wrap">
          <table>
            <thead><tr><th>ID</th><th>Name</th><th>Email</th><th>Role</th><th></th></tr></thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td>{u.id}</td><td>{u.name}</td><td>{u.email}</td>
                  <td>
                    <select value={u.role} onChange={(e) => changeRole(u.id, e.target.value)}>
                      <option value="farmer">farmer</option>
                      <option value="expert">expert</option>
                      <option value="admin">admin</option>
                    </select>
                  </td>
                  <td><button className="small danger" onClick={() => remove(u.id)}>Delete</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <p className="hint">A user's old login keeps its old role until they log in again.</p>
    </div>
  );
}

function Crops() {
  const [crops, setCrops] = useState(null);
  const [form, setForm] = useState({ name: "", description: "" });
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState("");

  const load = () => api("/admin/crops").then(setCrops).catch((e) => setError(e.message));
  useEffect(() => { load(); }, []);

  async function save(e) {
    e.preventDefault();
    setError("");
    try {
      if (editId) await api(`/admin/crops/${editId}`, "PUT", form);
      else await api("/admin/crops", "POST", form);
      setForm({ name: "", description: "" });
      setEditId(null);
      await load();
    } catch (err) { setError(err.message); }
  }
  async function remove(id) {
    if (!window.confirm("Delete this crop?")) return;
    setError("");
    try { await api(`/admin/crops/${id}`, "DELETE"); await load(); } catch (err) { setError(err.message); }
  }

  return (
    <div className="card">
      <h2>Crops</h2>
      <form onSubmit={save}>
        <div className="row">
          <div><label>Name</label><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
          <div><label>Description</label><input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
          <button>{editId ? "Update" : "Add crop"}</button>
          {editId && <button type="button" className="secondary" onClick={() => { setEditId(null); setForm({ name: "", description: "" }); }}>Cancel</button>}
        </div>
      </form>
      {error && <div className="error">{error}</div>}
      {crops === null && !error && <p className="hint">Loading...</p>}
      {crops && (
        <div className="table-wrap" style={{ marginTop: 14 }}>
          <table>
            <thead><tr><th>ID</th><th>Name</th><th>Description</th><th></th></tr></thead>
            <tbody>
              {crops.map((c) => (
                <tr key={c.id}>
                  <td>{c.id}</td><td>{c.name}</td><td>{c.description}</td>
                  <td style={{ whiteSpace: "nowrap" }}>
                    <button className="small secondary" onClick={() => { setEditId(c.id); setForm({ name: c.name, description: c.description || "" }); }}>Edit</button>{" "}
                    <button className="small danger" onClick={() => remove(c.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <p className="hint">Crop names must match the model's labels exactly, so avoid renaming the 22 crops.</p>
    </div>
  );
}
