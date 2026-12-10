import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
  useLocation,
} from "react-router-dom";

import MainLayout from "./Layouts/MainLayout";

import Home from "./pages/Home";
import WebsiteCreation from "./pages/WebsiteCreation";
import Categories from "./pages/Categories";
import LearningCenter from "./pages/LearningCenter";
import Printer from "./pages/Printer";
import Loyiha from "./pages/Loyiha";
import Contact from "./pages/Contact";
import Dokon from "./pages/Dokon";

import AdminLogin from "./pages/AdminLogin";
import AdminPanel from "./pages/AdminPanel";
import AdminBanners from "./pages/AdminBanners";

// ADMIN HIMOYASI
function ProtectedAdmin({ children }) {
  const token = sessionStorage.getItem("robot_admin_token");
  const location = useLocation();

  if (!token) {
    return (
      <Navigate to="/admin/login" state={{ from: location.pathname }} replace />
    );
  }

  return children;
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "website", element: <WebsiteCreation /> },
      { path: "categories", element: <Categories /> },
      { path: "öquv_markazi", element: <LearningCenter /> },
      { path: "printer", element: <Printer /> },
      { path: "loyiha", element: <Loyiha /> },
      { path: "contact", element: <Contact /> },
      { path: "dokon", element: <Dokon /> },
    ],
  },

  // LOGIN
  {
    path: "/admin/login",
    element: <AdminLogin />,
  },

  // ASOSIY ADMIN
  {
    path: "/admin",
    element: (
      <ProtectedAdmin>
        <AdminPanel />
      </ProtectedAdmin>
    ),
  },

  // BANNER ADMIN
  {
    path: "/admin/banners",
    element: (
      <ProtectedAdmin>
        <AdminBanners />
      </ProtectedAdmin>
    ),
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
