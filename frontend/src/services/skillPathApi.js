import axios from "axios";

const api = axios.create({
  baseURL: "https://skill-path-finder-backed.onrender.com"
});

export default api;