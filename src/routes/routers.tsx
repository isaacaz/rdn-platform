import ProtectedRoute from "@/components/custom/protected-route";
import LoginPage from "@/modules/auth/pages/login/login";
import { Admin, Analytics, Landing, Root } from "@/pages/pages";
import type { RouteObject } from "react-router-dom";

import planesRoutes from "@/modules/planes/routes/routes";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Root />,
    children: [
      { index: true, element: <Landing /> },
      {
        element: <ProtectedRoute redirectTo="/auth/login" />,
        children: [
          {
            path: "admin/",
            element: <Admin />,
          },
          {
            path: "analytics/",
            element: <Analytics />,
          },
        ],
      },
      ...planesRoutes,
    ],
  },
  {
    path: "/auth",
    element: <ProtectedRoute redirectTo="/" />,
    children: [
      {
        path: "login",
        element: <LoginPage />,
      },
      {
        path: "register",
        element: <h1>Register</h1>,
      },
    ],
  },
  {
    //404
    path: "*",
    element: <h1>404 Not Found</h1>,
  },
];

export default routes;
