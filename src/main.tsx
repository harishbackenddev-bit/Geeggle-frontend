import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import App from "./App";
import { AuthProvider } from "./context/AuthContext";
import PushBootstrap from "./components/PushBootstrap";
import ScrollToTop from "./components/ScrollToTop";
import "./styles/app-ui.css";
import "./styles/app-pages.css";
import "./styles/gg-site.css";
import "./styles/find-jobs.css";
import "./styles/gg-responsive.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <ScrollToTop />
      <AuthProvider>
        <PushBootstrap />
        <App />
        <Toaster position="top-right" toastOptions={{ duration: 3500, style: { borderRadius: "12px", fontWeight: 600, fontSize: "14px" }, success: { iconTheme: { primary: "#16a34a", secondary: "#fff" } } }} />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
