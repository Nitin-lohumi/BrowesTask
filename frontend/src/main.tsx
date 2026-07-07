import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { QueryClientProvider } from "@tanstack/react-query";
import { GoogleOAuthProvider } from "@react-oauth/google";
import AuthProvider from "../hooks/AuthProvider";
import "./index.css";

import AppRouter from "../Router/AppRouter";
import queryClient from "../utils/queryClient";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}>
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <RouterProvider router={AppRouter} />
      </AuthProvider>
    </QueryClientProvider>
  </GoogleOAuthProvider>,
);
