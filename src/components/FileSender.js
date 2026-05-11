import React, { useState } from "react";
import axios from "axios";

function FileSender() {
  const [file, setFile] = useState(null);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("");

  const uploadFile = async () => {
    if (!file) {
      setStatus("Choisissez d’abord un fichier.");
      return;
    }

    const formData = new FormData();
    formData.append("document", file);

    setStatus("upload");
    setProgress(0);

    try {
      await axios.post("https://httpbin.org/post", formData, {
        onUploadProgress: (event) => {
          const percent = Math.round((event.loaded * 100) / event.total);
          setProgress(percent);
        }
      });

      setStatus("Fichier envoyé avec succès.");
    } catch (error) {
      setStatus("Erreur pendant l’envoi du fichier.");
    }
  };

  return (
    <section className="card">
      <h2>Upload de fichier avec Axios</h2>

      <input
        type="file"
        onChange={(e) => {
          setFile(e.target.files[0]);
          setProgress(0);
          setStatus("");
        }}
      />

      <button onClick={uploadFile}>Envoyer le fichier</button>

      {status === "upload" && (
        <div className="progress">
          <div style={{ width: `${progress}%` }}></div>
        </div>
      )}

      {progress > 0 && <p>{progress}%</p>}
      {status && status !== "upload" && <p className="message">{status}</p>}
    </section>
  );
}

export default FileSender;