import React, { useState } from "react";

function FetchArticleDetails() {
  const [articleId, setArticleId] = useState("");
  const [article, setArticle] = useState(null);
  const [comments, setComments] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const getArticle = async () => {
    if (!articleId) {
      setError("Veuillez saisir un ID.");
      return;
    }

    setLoading(true);
    setError("");
    setArticle(null);
    setComments([]);

    const controller = new AbortController();

    const timer = setTimeout(() => {
      controller.abort();
    }, 5000);

    try {
      const articleResponse = await fetch(
        `http://localhost:3001/articles/${articleId}`,
        {
          signal: controller.signal
        }
      );

      if (!articleResponse.ok) {
        throw new Error("Article introuvable.");
      }

      const articleData = await articleResponse.json();

      const commentsResponse = await fetch(
        `http://localhost:3001/messages?articleId=${articleId}`
      );

      const commentsData = await commentsResponse.json();

      setArticle(articleData);
      setComments(commentsData);
    } catch (err) {
      if (err.name === "AbortError") {
        setError("La requête a dépassé 5 secondes.");
      } else {
        setError(err.message);
      }
    } finally {
      clearTimeout(timer);
      setLoading(false);
    }
  };

  return (
    <section className="card">
      <h2>Fetch — Détails d’un article</h2>

      <div className="line-form">
        <input
          type="number"
          placeholder="ID article"
          value={articleId}
          onChange={(e) => setArticleId(e.target.value)}
        />
        <button onClick={getArticle}>Chercher</button>
      </div>

      {loading && <p className="info">Recherche en cours...</p>}
      {error && <p className="error">{error}</p>}

      {article && (
        <div className="details">
          <h3>{article.title}</h3>
          <p>{article.body}</p>
          <strong>Auteur : {article.writer}</strong>

          <h4>Commentaires</h4>

          {comments.length === 0 ? (
            <p>Aucun commentaire.</p>
          ) : (
            comments.map((comment) => (
              <p key={comment.id} className="comment">
                {comment.content}
              </p>
            ))
          )}
        </div>
      )}
    </section>
  );
}

export default FetchArticleDetails;