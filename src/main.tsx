import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import App from "./App";
import { AuthProvider } from "./context/AuthContext";
import ScrollToTop from "./components/ScrollToTop";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <ScrollToTop />
      <AuthProvider>
        <App />
        <Toaster position="top-right" toastOptions={{ duration: 3500, style: { borderRadius: "12px", fontWeight: 600, fontSize: "14px" }, success: { iconTheme: { primary: "#16a34a", secondary: "#fff" } } }} />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
