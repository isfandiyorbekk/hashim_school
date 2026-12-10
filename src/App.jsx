import { createBrowserRouter, RouterProvider } from "react-router-dom";
import AdminBanners from "./pages/AdminBanners";
import MainLayout from "./Layouts/MainLayout";

import Home from "./pages/Home";
import WebsiteCreation from "./pages/WebsiteCreation";
import Categories from "./pages/Categories";
import LearningCenter from "./pages/LearningCenter";
import Printer from "./pages/Printer";
import Loyiha from "./pages/Loyiha";
import Contact from "./pages/Contact";
import Dokon from "./pages/Dokon";

// ADMIN SAHIFALARI
import AdminLogin from "./pages/AdminLogin";
import AdminPanel from "./pages/AdminPanel";

const router = createBrowserRouter([
  // ODDIY FOYDALANUVCHILAR
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "website",
        element: <WebsiteCreation />,
      },
      {
        path: "categories",
        element: <Categories />,
      },
      {
        path: "öquv_markazi",
        element: <LearningCenter />,
      },
      {
        path: "printer",
        element: <Printer />,
      },
      {
        path: "loyiha",
        element: <Loyiha />,
      },
      {
        path: "contact",
        element: <Contact />,
      },
      {
        path: "dokon",
        element: <Dokon />,
      },
      { path: "/admin/banners", element: <AdminBanners /> },
    ],
  },

  // ADMIN LOGIN
  {
    path: "/admin/login",
    element: <AdminLogin />,
  },

  // ADMIN PANEL
  {
    path: "/admin",
    element: <AdminPanel />,
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
