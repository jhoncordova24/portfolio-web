import { createRoot, hydrateRoot } from "react-dom/client";
import "aos/dist/aos.css";
import "./styles/tailwind.css";
import "./styles/index.css";
import App from "./App.jsx";

// Al recargar, empezar siempre arriba.
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
window.scrollTo(0, 0);

const root = document.getElementById("root");
// En producción el HTML ya viene prerenderizado; en desarrollo el root está vacío.
if (root.firstElementChild) hydrateRoot(root, <App />);
else createRoot(root).render(<App />);
