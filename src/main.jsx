import React from "react";
import ReactDOM from "react-dom/client";
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";

import Home from "./pages/Home";
import Courses from "./pages/Courses";
import Projects from "./pages/Projects";
import Placement from "./pages/Placement";
import AIProjects from "./pages/AIProjects";
import Arduino from "./pages/Arduino";

import "./App.css";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/courses",
    element: <Courses />,
  },
  {
    path: "/projects",
    element: <Projects />,
  },
  {
    path: "/placement",
    element: <Placement />,
  },
  {
    path: "/ai-projects",
    element: <AIProjects />,
  },
  {
    path: "/arduino",
    element: <Arduino />,
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);