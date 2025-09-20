import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";
import { AuthProvider } from "./context/AuthContext";
import { JobsProvider } from "./context/JobsContext";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthProvider>
      <JobsProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </JobsProvider>
    </AuthProvider>
  </React.StrictMode>
);
