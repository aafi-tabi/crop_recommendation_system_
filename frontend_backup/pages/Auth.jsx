import { useState } from "react";
import { api, saveSession } from "../api";

export default function Auth({ onLogin }) {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      if (mode === "register") {
        await api("/auth/register", "POST", form);
      }
      const data = await api("/auth/login", "POST", { email: form.email, password: form.password });
      const session = { token: data.access_token, role: data.role, email: form.email };
      saveSession(session);
      onLogin(session);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="center card">
      <h2>{mode === "login" ? "Log in" : "Create account"}</h2>
      <p className="hint">Crop Recommendation System</p>
      <form onSubmit={submit}>
        {mode === "register" && (
          <div style={{ marginBottom: 12 }}>
            <label>Name</label>
            <input value={form.name} onChange={set("name")} required />
          </div>
        )}
        <div style={{ marginBottom: 12 }}>
          <label>Email</label>
          <input type="email" value={form.email} onChange={set("email")} required />
        </div>
        <div style={{ marginBottom: 12 }}>
          <label>Password</label>
          <input type="password" value={form.password} onChange={set("password")} required />
        </div>
        {error && <div className="error">{error}</div>}
        <button disabled={busy} style={{ width: "100%" }}>
          {busy ? "Please wait..." : mode === "login" ? "Log in" : "Register and log in"}
        </button>
      </form>
      <p className="hint" style={{ marginTop: 14 }}>
        {mode === "login" ? "New farmer? " : "Already have an account? "}
        <button className="link" onClick={() => { setMode(mode === "login" ? "register" : "login"); setError(""); }}>
          {mode === "login" ? "Create an account" : "Log in"}
        </button>
      </p>
    </div>
  );
}
