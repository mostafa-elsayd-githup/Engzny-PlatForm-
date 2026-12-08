import { createBrowserRouter } from "react-router";
import LandingPage from "../pages/LandingPage";
import LoginPage from "../pages/auth/loginPage";
import RegisterPage from "../pages/auth/RegisterPage";
import { adminRouter } from "./AdminRoutes";
import { workerRouter } from "./WorkerRoutes";
import { clientRoutes } from "./ClientRoutes";
import ServiceDetails from "../pages/ServiceDetails";
import NotFoundPage from "../pages/NotFoundPage";
import ProtectedRoute from "./ProtectedRoute";
import JoinAsWorkerForm from "../pages/worker/JoinAsWorkerForm";
import ContactUsWithWhatsApp from "../pages/worker/ContactUsWithWhatsApp";
export const router = createBrowserRouter([
  { path: "/", element: <LandingPage /> },
  { path: "/login", element: <LoginPage /> },
  { path: "/register", element: <RegisterPage /> },
  { path: "/serviceDetails", element: <ServiceDetails /> },
  { path: "/ContactUsWithWhatsApp", element: <ContactUsWithWhatsApp /> },
  { path: "/JoinAsWorkerForm", element: <JoinAsWorkerForm /> },
  {
    element: <ProtectedRoute />,
    children: [...adminRouter, ...workerRouter, ...clientRoutes],
  },
  { path: "*", element: <NotFoundPage /> },
]);
