import React, { useEffect, useState } from "react";

function FetchStudents() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    level: "User"
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const loadStudents = async () => {
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("http://localhost:3001/students");

      if (!response.ok) {
        throw new Error("Impossible de charger les étudiants");
      }

      const data = await response.json();
      setStudents(data);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const addStudent = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const response = await fetch("http://localhost:3001/students", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      if (!response.ok) {
        throw new Error("Erreur lors de l’ajout");
      }

      const newStudent = await response.json();
      setStudents([...students, newStudent]);

      setForm({
        fullName: "",
        email: "",
        level: "User"
      });

      setMessage("Étudiant ajouté avec succès.");
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <section className="card">
      <h2>Fetch — Gestion des étudiants</h2>

      {loading && <p className="info">Chargement...</p>}
      {message && <p className="message">{message}</p>}

      <form onSubmit={addStudent} className="form">
        <input
          type="text"
          name="fullName"
          placeholder="Nom complet"
          value={form.fullName}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Adresse email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <select name="level" value={form.level} onChange={handleChange}>
          <option value="User">Utilisateur</option>
          <option value="Admin">Administrateur</option>
        </select>

        <button type="submit">Ajouter</button>
      </form>

      <div className="list">
        {students.map((student) => (
          <div className="item" key={student.id}>
            <h3>{student.fullName}</h3>
            <p>{student.email}</p>
            <span>{student.level}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FetchStudents;