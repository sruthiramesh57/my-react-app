
import axios from "axios";

const api = axios.create({
  baseURL: "https://student-backend-xqds.onrender.com"
});

export default api;
