import axios from "axios";

const axiosClient = axios.create({
  baseURL: "http://localhost:3001",
  timeout: 8000,
  headers: {
    "Content-Type": "application/json"
  }
});

axiosClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("tp11_token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    console.log("Requête envoyée :", config.method?.toUpperCase(), config.url);
    return config;
  },
  (error) => Promise.reject(error)
);

axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      console.error("Erreur serveur :", error.response.status);
    } else if (error.request) {
      console.error("Aucune réponse du serveur");
    } else {
      console.error("Erreur :", error.message);
    }

    return Promise.reject(error);
  }
);

export default axiosClient;