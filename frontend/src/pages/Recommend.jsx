import { useState } from "react";
import { api } from "../api";
import Result from "./Result.jsx";

const FIELDS = [
  ["n", "Nitrogen (N)", "0 to 200"],
  ["p", "Phosphorus (P)", "0 to 200"],
  ["k", "Potassium (K)", "0 to 250"],
  ["ph", "Soil pH", "0 to 14"],
  ["temperature", "Temperature (°C)", "0 to 50"],
  ["humidity", "Humidity (%)", "0 to 100"],
  ["rainfall", "Rainfall (mm)", "0 to 400"],
];
const EMPTY = Object.fromEntries(FIELDS.map(([key]) => [key, ""]));

export default function Recommend() {
  const [form, setForm] = useState(EMPTY);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setError("");
    setResult(null);
    setBusy(true);
    try {
      // Empty boxes stay empty so the backend reports them as missing.
      const body = {};
      for (const [key] of FIELDS) body[key] = form[key] === "" ? null : Number(form[key]);
      setResult(await api("/recommend", "POST", body));
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <div className="card">
        <h2>Get a crop recommendation</h2>
        <p className="hint">Enter your soil and weather values. The model returns the three best crops.</p>
        <form onSubmit={submit}>
          <div className="grid">
            {FIELDS.map(([key, label, range]) => (
              <div key={key}>
                <label>{label} <span className="hint">({range})</span></label>
                <input type="number" step="any" value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
              </div>
            ))}
          </div>
          {error && <div className="error">{error}</div>}
          <div className="row" style={{ justifyContent: "flex-start" }}>
            <button disabled={busy}>{busy ? "Working..." : "Recommend"}</button>
            <button type="button" className="secondary" onClick={() => setForm({ n: 90, p: 42, k: 43, ph: 6.5, temperature: 20.9, humidity: 82, rainfall: 202.9 })}>
              Fill example
            </button>
          </div>
        </form>
      </div>
      {result && <Result data={result} />}
    </>
  );
}
