import { createBrowserRouter } from "react-router";
import LandingPage from "../pages/LandingPage";
import LoginPage from "../pages/auth/loginPage";
import RegisterPage from "../pages/auth/RegisterPage";
import { adminRouter } from "./AdminRoutes";
import { workerRouter } from "./WorkerRoutes";
import { clientRoutes } from "./ClientRoutes";
import ServiceDetails from "../pages/ServiceDetails";
import NotFoundPage from "../pages/NotFoundPage";
import JoinAsWorker from "../pages/worker/JoinAsWorker";
export const router = createBrowserRouter([
  { path: "/", element: <LandingPage /> },
  { path: "/login", element: <LoginPage /> },
  { path: "/register", element: <RegisterPage /> },
  { path: "/serviceDetails", element: <ServiceDetails /> },
  { path: "/joinAsworker", element: <JoinAsWorker/> },
  { path: "*", element: <NotFoundPage /> },
  ...adminRouter,
  ...workerRouter,
  ...clientRoutes,
]);
