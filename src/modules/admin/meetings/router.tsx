import { lazy } from "react";
import type { RouteObject } from "react-router-dom";
import LayoutMeeting from "./pages/_layout";
/* import DeparmentsPage from "./pages";
import NewDepartmentPage from "./pages/new";
import EditDepartmentPage from "./pages/edit"; */

const DeparmentsPage = lazy(() => import("./pages"));
const NewDepartmentPage = lazy(() => import("./pages/new"));
const EditDepartmentPage = lazy(() => import("./pages/edit"));

const router: RouteObject = {
  path: "reuniones",
  //  errorElement: <GeneralError />,
  element: <LayoutMeeting />,
  children: [
    {
      path: "",
      element: <DeparmentsPage />,
    },
    {
      path: "new",
      element: <NewDepartmentPage />,
    },
    {
      path: "edit/:id",
      element: <EditDepartmentPage />,
    },
  ],
};

export default router;
