// src/main.jsx — versão atualizada e estável

import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import AppRoutes from "./AppRoutes.jsx";
import "./index.css";
import "./styles/animations.css";
import "./styles/responsive-mobile.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <HelmetProvider>
      {/* BrowserRouter centraliza todo o roteamento do site */}
      <BrowserRouter basename="/">
        <AppRoutes />
      </BrowserRouter>
    </HelmetProvider>
  </React.StrictMode>
);
