import { createRoot } from "react-dom/client";
import axios from "axios";
import App from "./App.jsx";
import { Provider } from "react-redux";
import { store } from "./app/store.js";

const apiBaseUrl = import.meta.env.VITE_API_URL
  ? import.meta.env.VITE_API_URL.replace(/\/$/, "")
  : "";

axios.defaults.baseURL = apiBaseUrl;
axios.defaults.withCredentials = true;

createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <App />
  </Provider>,
);
