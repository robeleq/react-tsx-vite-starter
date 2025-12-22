import ReactDOM from "react-dom/client";
import "./app.css";
import App from "./App";
import React from "react";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

// This will set light / dark mode on load
// initializeTheme();
