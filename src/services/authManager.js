import axiosClient from "./axiosClient";

const TOKEN_KEY = "tp11_token";

const authManager = {
  login: async (email, password) => {
    const fakeToken = "demo-token-2026";

    localStorage.setItem(TOKEN_KEY, fakeToken);

    return {
      email,
      role: "student"
    };
  },

  logout: () => {
    localStorage.removeItem(TOKEN_KEY);
  },

  isConnected: () => {
    return localStorage.getItem(TOKEN_KEY) !== null;
  },

  getToken: () => {
    return localStorage.getItem(TOKEN_KEY);
  },

  getStudents: async () => {
    const response = await axiosClient.get("/students");
    return response.data;
  }
};

export default authManager;