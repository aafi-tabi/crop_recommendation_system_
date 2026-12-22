import { useEffect, useState } from "react";
import { api, formatDate } from "../api";
import Result from "./Result.jsx";

export default function Expert() {
  const [items, setItems] = useState(null);
  const [selected, setSelected] = useState(null);
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    api("/expert/recommendations").then(setItems).catch((e) => setError(e.message));
  }, []);

  async function open(id) {
    setError("");
    setMessage("");
    try {
      setSelected(await api(`/expert/recommendations/${id}`));
    } catch (e) {
      setError(e.message);
    }
  }

  async function sendAdvice(e) {
    e.preventDefault();
    setError("");
    setMessage("");
    try {
      await api(`/expert/recommendations/${selected.id}/advice`, "POST", { text });
      setText("");
      setMessage("Advice saved.");
      setSelected(await api(`/expert/recommendations/${selected.id}`));
    } catch (e2) {
      setError(e2.message);
    }
  }

  return (
    <>
      <div className="card">
        <h2>Review recommendations</h2>
        {items === null && !error && <p className="hint">Loading...</p>}
        {items?.length === 0 && <p className="hint">No recommendations yet.</p>}
        {items?.length > 0 && (
          <div className="table-wrap">
            <table>
              <thead><tr><th>#</th><th>Date</th><th>Farmer</th><th>N</th><th>P</th><th>K</th><th>pH</th><th></th></tr></thead>
              <tbody>
                {items.map((r) => (
                  <tr key={r.id}>
                    <td>{r.id}</td><td>{formatDate(r.created_at)}</td><td>{r.farmer_id}</td>
                    <td>{r.n}</td><td>{r.p}</td><td>{r.k}</td><td>{r.ph}</td>
                    <td><button className="small" onClick={() => open(r.id)}>Open</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      {error && <div className="error">{error}</div>}
      {selected && (
        <>
          <Result data={selected} />
          <div className="card">
            <h3>Add advice for #{selected.id}</h3>
            <form onSubmit={sendAdvice}>
              <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="Write advice for the farmer (max 2000 characters)" />
              {message && <div className="ok">{message}</div>}
              <button style={{ marginTop: 10 }}>Save advice</button>
            </form>
          </div>
        </>
      )}
    </>
  );
}
