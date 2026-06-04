import { createBrowserRouter, Navigate } from "react-router-dom";
import Layout from "./pages/Layout";
import Home from "./pages/Home";
import Demo from "./pages/Demo";
import Single from "./pages/Single";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Private from "./pages/Private";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { path: "/", element: <Navigate to="/signup" replace /> },
      { path: "/demo", element: <Demo /> },
      { path: "/single/:theid", element: <Single /> },
      { path: "/signup", element: <Signup /> },
      { path: "/login", element: <Login /> },
      { path: "/private", element: <Private /> },
    ],
  },
]);
