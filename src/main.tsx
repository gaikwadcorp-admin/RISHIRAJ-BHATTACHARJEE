import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter } from "react-router-dom";
import App from "./App.tsx";
import GTMPageView from "./analytics/gtmPageView.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <GTMPageView />
      <div className="montserrat-regular">
        <App />
      </div>
    </BrowserRouter>
  </StrictMode>
);
