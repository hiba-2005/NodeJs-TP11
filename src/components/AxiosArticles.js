import React, { useEffect, useState } from "react";
import axiosClient from "../services/axiosClient";

function AxiosArticles() {
  const [articles, setArticles] = useState([]);
  const [form, setForm] = useState({
    title: "",
    writer: "",
    body: ""
  });
  const [error, setError] = useState("");

  const loadArticles = async () => {
    try {
      const response = await axiosClient.get("/articles");
      setArticles(response.data);
    } catch (err) {
      setError("Erreur lors du chargement des articles.");
    }
  };

  useEffect(() => {
    loadArticles();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const addArticle = async (e) => {
    e.preventDefault();

    try {
      const response = await axiosClient.post("/articles", form);
      setArticles([...articles, response.data]);

      setForm({
        title: "",
        writer: "",
        body: ""
      });
    } catch (err) {
      setError("Erreur lors de l’ajout.");
    }
  };

  const deleteArticle = async (id) => {
    const confirmDelete = window.confirm("Voulez-vous supprimer cet article ?");

    if (!confirmDelete) return;

    try {
      await axiosClient.delete(`/articles/${id}`);
      setArticles(articles.filter((article) => article.id !== id));
    } catch (err) {
      setError("Erreur lors de la suppression.");
    }
  };

  return (
    <section className="card">
      <h2>Axios — Gestion des articles</h2>

      {error && <p className="error">{error}</p>}

      <form className="form" onSubmit={addArticle}>
        <input
          type="text"
          name="title"
          placeholder="Titre"
          value={form.title}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="writer"
          placeholder="Auteur"
          value={form.writer}
          onChange={handleChange}
          required
        />

        <textarea
          name="body"
          placeholder="Contenu"
          value={form.body}
          onChange={handleChange}
          required
        ></textarea>

        <button type="submit">Créer article</button>
      </form>

      <div className="list">
        {articles.map((article) => (
          <div className="item" key={article.id}>
            <h3>{article.title}</h3>
            <p>{article.body}</p>
            <small>{article.writer}</small>
            <br />
            <button className="danger" onClick={() => deleteArticle(article.id)}>
              Supprimer
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default AxiosArticles;