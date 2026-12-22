import { formatDate } from "../api";

// Shows soil values, the three crops with scores, and expert advice.
export default function Result({ data }) {
  const soil = data.soil;
  return (
    <div className="card">
      <h3>Recommendation #{data.id}</h3>
      <p className="hint">{formatDate(data.created_at)}</p>
      <p className="hint">
        N {soil.n} | P {soil.p} | K {soil.k} | pH {soil.ph} | Temp {soil.temperature} | Humidity {soil.humidity} | Rainfall {soil.rainfall}
      </p>
      <h3 style={{ marginTop: 16 }}>Top 3 crops</h3>
      {data.crops.map((c, i) => (
        <div className="crop" key={c.crop}>
          <span className="name">{i + 1}. {c.crop}</span>
          <div className="bar"><div style={{ width: `${Math.max(c.score * 100, 1)}%` }} /></div>
          <span className="pct">{(c.score * 100).toFixed(1)}%</span>
        </div>
      ))}
      <h3 style={{ marginTop: 16 }}>Expert advice</h3>
      {data.advice?.length ? (
        data.advice.map((a) => (
          <div className="advice" key={a.id}>
            {a.text}
            <div className="hint">{formatDate(a.created_at)}</div>
          </div>
        ))
      ) : (
        <p className="hint">No advice yet.</p>
      )}
    </div>
  );
}
