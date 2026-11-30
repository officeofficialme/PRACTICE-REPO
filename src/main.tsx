import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import DataShare from "./ContextAPI/context/DataShare.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <DataShare>
      <App />
    </DataShare>
  </StrictMode>,
);
