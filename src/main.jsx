import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css"; // Impor CSS dari Index CSS dan ditanam ke main JSX 
import { BrowserRouter } from "react-router-dom";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
