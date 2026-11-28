import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/index.css";
import App from "./components/App.tsx";

// if anyone's peeping at the console, they're likely to have found a bug
console.log(
  "Found a bug or want to request a feature? Check out " +
    "https://github.com/raian621/splitter/issues to see if it's already being " +
    "worked on, or submit an issue!",
);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
