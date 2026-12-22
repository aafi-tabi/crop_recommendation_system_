import { useEffect, useState } from "react";
import { api, formatDate } from "../api";
import Result from "./Result.jsx";

export default function History() {
  const [items, setItems] = useState(null);
  const [selected, setSelected] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api("/history").then(setItems).catch((e) => setError(e.message));
  }, []);

  async function open(id) {
    setError("");
    try {
      setSelected(await api(`/history/${id}`));
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <>
      <div className="card">
        <h2>My history</h2>
        {error && <div className="error">{error}</div>}
        {items === null && !error && <p className="hint">Loading...</p>}
        {items?.length === 0 && <p className="hint">No recommendations yet.</p>}
        {items?.length > 0 && (
          <div className="table-wrap">
            <table>
              <thead><tr><th>#</th><th>Date</th><th>N</th><th>P</th><th>K</th><th>pH</th><th>Temp</th><th>Hum.</th><th>Rain</th><th></th></tr></thead>
              <tbody>
                {items.map((r) => (
                  <tr key={r.id}>
                    <td>{r.id}</td><td>{formatDate(r.created_at)}</td>
                    <td>{r.n}</td><td>{r.p}</td><td>{r.k}</td><td>{r.ph}</td>
                    <td>{r.temperature}</td><td>{r.humidity}</td><td>{r.rainfall}</td>
                    <td><button className="small" onClick={() => open(r.id)}>View</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      {selected && <Result data={selected} />}
    </>
  );
}
