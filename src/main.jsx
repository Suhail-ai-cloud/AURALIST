import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { initSmoothScroll } from "./utils/smoothScroll";

initSmoothScroll(); // 🔑 APPLY TO ALL PAGES

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
