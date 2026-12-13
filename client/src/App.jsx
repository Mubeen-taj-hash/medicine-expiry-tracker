import { useEffect, useState } from "react";
import "./App.css";

const API = "http://localhost:5050/api/medicines";
const emptyForm = { name: "", quantity: "", expiryDate: "", forWhom: "" };

// one helper for all API calls
async function request(url, options) {
  const res = await fetch(url, options);
  const data = await res.json();
  if (!res.ok) throw new Error(data.message);
  return data;
}

export default function App() {
  const [medicines, setMedicines] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  const load = () =>
    request(API).then(setMedicines).catch((e) => setError(e.message));

  useEffect(() => { load(); }, []);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const reset = () => { setForm(emptyForm); setEditingId(null); };

  async function save(e) {
    e.preventDefault();
    if (!form.name.trim()) return setError("Name is required");
    try {
      await request(editingId ? `${API}/${editingId}` : API, {
        method: editingId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      setError("");
      reset();
      load();
    } catch (err) {
      setError(err.message);
    }
  }

  function edit(m) {
    setEditingId(m._id);
    setForm({
      name: m.name,
      quantity: m.quantity,
      expiryDate: m.expiryDate.slice(0, 10),
      forWhom: m.forWhom || "",
    });
  }

  async function remove(id) {
    if (!window.confirm("Delete this medicine?")) return;
    try {
      await request(`${API}/${id}`, { method: "DELETE" });
      if (id === editingId) reset();
      load();
    } catch (err) {
      setError(err.message);
    }
  }

  const count = (status) => medicines.filter((m) => m.status === status).length;
  const shown = medicines.filter((m) =>
    m.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main>
      <h1>💊 Medicine Expiry Tracker</h1>

      <div className="summary">
        <div className="card expired">Expired: {count("Expired")}</div>
        <div className="card soon">Expiring Soon: {count("Expiring Soon")}</div>
        <div className="card safe">Safe: {count("Safe")}</div>
      </div>

      <form onSubmit={save}>
        <input name="name" placeholder="Medicine name" value={form.name} onChange={change} required />
        <input name="quantity" type="number" min="0" placeholder="Quantity" value={form.quantity} onChange={change} required />
        <input name="expiryDate" type="date" value={form.expiryDate} onChange={change} required />
        <input name="forWhom" placeholder="For whom (optional)" value={form.forWhom} onChange={change} />
        <button>{editingId ? "Update" : "Add"}</button>
        {editingId && <button type="button" onClick={reset}>Cancel</button>}
      </form>

      {error && <p className="error">{error}</p>}

      <input placeholder="Search medicine..." value={search} onChange={(e) => setSearch(e.target.value)} />

      <table>
        <thead>
          <tr><th>Name</th><th>Qty</th><th>Expiry</th><th>For</th><th>Status</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {shown.map((m) => (
            <tr key={m._id}>
              <td>{m.name}</td>
              <td>{m.quantity}</td>
              <td>{m.expiryDate.slice(0, 10)}</td>
              <td>{m.forWhom || "-"}</td>
              <td className={m.status === "Expired" ? "expired" : m.status === "Safe" ? "safe" : "soon"}>{m.status}</td>
              <td>
                <button onClick={() => edit(m)}>Edit</button>
                <button onClick={() => remove(m._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {shown.length === 0 && <p>No medicines found.</p>}
    </main>
  );
}