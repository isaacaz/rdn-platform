import ProtectedRoute from "@/components/custom/protected-route";
import LoginPage from "@/modules/auth/pages/login/login";
import { Admin, Analytics, Landing, Root } from "@/pages/pages";
import type { RouteObject } from "react-router-dom";
import PlanesPage from "../pages/index";

const routes: RouteObject[] = [
  {
    path: "planes",
    element: <PlanesPage />,
  },
];

export default routes;
