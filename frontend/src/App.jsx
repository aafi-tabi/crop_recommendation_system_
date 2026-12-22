import { useState } from "react";
import { getSession, clearSession } from "./api";
import Auth from "./pages/Auth.jsx";
import Recommend from "./pages/Recommend.jsx";
import History from "./pages/History.jsx";
import Expert from "./pages/Expert.jsx";
import Admin from "./pages/Admin.jsx";

// Pages each role can see. The backend checks the role again on every request.
const PAGES = {
  farmer: [["recommend", "Get recommendation"], ["history", "My history"]],
  expert: [["expert", "Review recommendations"]],
  admin: [["admin", "Admin"]],
};

export default function App() {
  const [session, setSession] = useState(getSession());
  const [page, setPage] = useState(null);

  if (!session) return <Auth onLogin={(s) => { setSession(s); setPage(null); }} />;

  const pages = PAGES[session.role] || [];
  const current = page || pages[0]?.[0];

  function logout() {
    clearSession();
    setSession(null);
  }

  return (
    <>
      <div className="topbar">
        <span className="brand">Crop Recommendation System</span>
        {pages.map(([key, label]) => (
          <button key={key} className={current === key ? "active" : ""} onClick={() => setPage(key)}>
            {label}
          </button>
        ))}
        <span className="who">{session.email} ({session.role})</span>
        <button onClick={logout}>Log out</button>
      </div>
      <div className="container">
        {current === "recommend" && <Recommend />}
        {current === "history" && <History />}
        {current === "expert" && <Expert />}
        {current === "admin" && <Admin />}
        {!current && <div className="card">No pages for this role.</div>}
      </div>
    </>
  );
}
