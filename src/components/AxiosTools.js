import React, { useState } from "react";
import axiosClient from "../services/axiosClient";
import cacheManager from "../services/cacheManager";

function AxiosTools() {
  const [keyword, setKeyword] = useState("");
  const [results, setResults] = useState([]);
  const [message, setMessage] = useState("");

  const searchArticles = async () => {
    if (!keyword.trim()) {
      setMessage("Tapez un mot-clé.");
      return;
    }

    const cacheKey = `search-${keyword}`;
    const cached = cacheManager.read(cacheKey);

    if (cached) {
      setResults(cached);
      setMessage("Résultat chargé depuis le cache.");
      return;
    }

    try {
      const response = await axiosClient.get(`/articles?q=${keyword}`);
      setResults(response.data);
      cacheManager.save(cacheKey, response.data);
      setMessage("Résultat chargé depuis l’API.");
    } catch (error) {
      setMessage("Erreur pendant la recherche.");
    }
  };

  const loadAllResources = async () => {
    try {
      const [studentsRes, articlesRes, messagesRes] = await Promise.all([
        axiosClient.get("/students"),
        axiosClient.get("/articles"),
        axiosClient.get("/messages")
      ]);

      setMessage(
        `Ressources chargées : ${studentsRes.data.length} étudiants, ${articlesRes.data.length} articles, ${messagesRes.data.length} messages.`
      );
    } catch (error) {
      setMessage("Erreur lors du chargement multiple.");
    }
  };

  return (
    <section className="card">
      <h2>Axios — Recherche, cache et requêtes parallèles</h2>

      <div className="line-form">
        <input
          type="text"
          placeholder="Mot-clé"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
        <button onClick={searchArticles}>Rechercher</button>
      </div>

      <button onClick={loadAllResources}>Charger toutes les ressources</button>

      {message && <p className="message">{message}</p>}

      <div className="list">
        {results.map((item) => (
          <div className="item" key={item.id}>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default AxiosTools;