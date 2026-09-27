import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./styles/tokens.css";
import "./styles/global.css";
import "./components/Navbar.css";
import "./components/Footer.css";
import "./components/Shot.css";
import "./components/StatusBadge.css";
import "./components/ProjectCard.css";
import "./components/BrowserFrame.css";
import "./components/BackToTop.css";
import "./pages/Home.css";
import "./pages/Projects.css";
import "./pages/CaseStudy.css";
import "./pages/About.css";
import "./pages/Contact.css";
import "./pages/NotFound.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
