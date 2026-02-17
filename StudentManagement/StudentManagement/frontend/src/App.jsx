import React, { useEffect, useState } from "react";
import "./App.css";

const API = "http://localhost:8000/api/students/";

export default function App() {
  const [students, setStudents] = useState([]);
  const [id, setId] = useState(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [age, setAge] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadStudents();
  }, []);

  // Load Students
  async function loadStudents() {
    setLoading(true);
    const res = await fetch(API);
    const data = await res.json();
    setStudents(data);
    setLoading(false);
  }

  // Submit (Add or Update)
  async function handleSubmit(e) {
    e.preventDefault();

    const student = {
      name: name,
      phone: phone,
      age: Number(age),
    };

    if (id) {
      await fetch(API + id + "/", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(student),
      });
    } else {
      await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(student),
      });
    }

    setId(null);
    setName("");
    setPhone("");
    setAge("");
    loadStudents();
  }

  // Edit
  function handleEdit(s) {
    setId(s.id);
    setName(s.name);
    setPhone(s.phone);
    setAge(s.age);
  }

  // Delete
  async function handleDelete(id) {
    await fetch(API + id + "/", {
      method: "DELETE",
    });
    loadStudents();
  }

  return (
    <div className="app-root">
      <nav className="nav">
        <div className="nav-inner">Student Management</div>
      </nav>

      {/* Studetns Add Form  */}
      <main className="container">
        <section className="card">
          <h2>{id ? "Edit Student" : "Add Student"}</h2>
          <form onSubmit={handleSubmit} className="simple-form">
            <label>
              Name
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </label>

            <label>
              Phone
              <input value={phone} onChange={(e) => setPhone(e.target.value)} />
            </label>

            <label>
              Age
              <input value={age} onChange={(e) => setAge(e.target.value)} />
            </label>

            <div className="form-actions">
              <button type="submit">{id ? "Update" : "Save"}</button>

              <button
                type="button"
                onClick={() => {
                  setId(null);
                  setName("");
                  setPhone("");
                  setAge("");
                }}
              >
                Clear
              </button>
            </div>
          </form>
        </section>

        {/* Students List Table  */}
        <section className="card">
          <h2>Students</h2>

          {loading ? (
            <div>Loading...</div>
          ) : students.length === 0 ? (
            <div>No students yet.</div>
          ) : (
            <table className="simple-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Phone</th>
                  <th>Age</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map((s) => (
                  <tr key={s.id}>
                    <td>{s.id}</td>
                    <td>{s.name}</td>
                    <td>{s.phone}</td>
                    <td>{s.age}</td>
                    <td>
                      <button onClick={() => handleEdit(s)}>Edit</button>
                      <button onClick={() => handleDelete(s.id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      </main>

      <footer className="footer">Student Management</footer>
    </div>
  );
}
