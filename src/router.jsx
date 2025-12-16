import React from "react";
import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import Home from "./pages/Home";
import About from "./pages/About";
import Partners from "./pages/Partners";
import SubBrands from "./pages/SubBrands";
import Leadership from "./pages/Leadership";
import Blog from "./pages/Blog";
import Announcements from "./pages/Announcements";
import Events from "./pages/Events";
import FutureVision from "./pages/FutureVision";
import Projects from "./pages/Projects";
import Reviews from "./pages/Reviews";
import Clients from "./pages/Clients";
import Careers from "./pages/Careers";
import Login from "./pages/Login";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      { path: "partners", element: <Partners /> },
      { path: "sub-brands", element: <SubBrands /> },
      { path: "leadership", element: <Leadership /> },
      { path: "blog", element: <Blog /> },
      { path: "announcements", element: <Announcements /> },
      { path: "events", element: <Events /> },
      { path: "future-vision", element: <FutureVision /> },
      { path: "projects", element: <Projects /> },
      { path: "reviews", element: <Reviews /> },
      { path: "clients", element: <Clients /> },
      { path: "careers", element: <Careers /> },
      { path: "login", element: <Login /> }
    ]
  }
]);

export default router;
