import React, { useState } from "react";
import "./App.css";

import FetchStudents from "./components/FetchStudents";
import FetchArticleDetails from "./components/FetchArticleDetails";
import FileSender from "./components/FileSender";
import AxiosArticles from "./components/AxiosArticles";
import AxiosTools from "./components/AxiosTools";

function App() {
  const [page, setPage] = useState("fetch-students");

  const showPage = () => {
    if (page === "fetch-students") return <FetchStudents />;
    if (page === "fetch-details") return <FetchArticleDetails />;
    if (page === "upload") return <FileSender />;
    if (page === "axios-articles") return <AxiosArticles />;
    if (page === "axios-tools") return <AxiosTools />;

    return <FetchStudents />;
  };

  return (
    <div className="app">
      <header className="hero">
        <h1>TP 11 — Communication HTTP</h1>
        <p>Application React utilisant Fetch API et Axios avec JSON Server</p>
      </header>

      <nav className="menu">
        <button onClick={() => setPage("fetch-students")}>Fetch CRUD</button>
        <button onClick={() => setPage("fetch-details")}>Fetch détails</button>
        <button onClick={() => setPage("upload")}>Upload</button>
        <button onClick={() => setPage("axios-articles")}>Axios CRUD</button>
        <button onClick={() => setPage("axios-tools")}>Axios avancé</button>
      </nav>

      <main>{showPage()}</main>

      <footer>
        <p>Réalisé dans le cadre du module Développement Web Full-Stack JS</p>
      </footer>
    </div>
  );
}

export default App;