import ProtectedRoute from "@/components/custom/protected-route";
import LoginPage from "@/modules/auth/pages/login/login";
import { Navigate, Outlet, type RouteObject } from "react-router-dom";
import { QueryParamProvider } from "use-query-params";
import { ReactRouter6Adapter } from "use-query-params/adapters/react-router-6";
import querystring from "query-string";

import planesRoutes from "@/modules/planes/routes/routes";
import PlanesPage from "@/modules/planes/pages";
import HomePageBusiness from "@/modules/home/pages";
import { isAuth } from "@/modules/auth/lib/is-auth";
import HomeLayout from "@/modules/home/pages/layout";
import RegisterBusinessPage from "@/modules/register-business/pages";
import RegisterBusinessEditPage from "@/modules/register-business/pages/[id]";
import SelectPlan from "@/modules/home/pages/select-plan";
import AdminRegisterBusinessPage from "@/modules/admin/registers/pages";
import AdminRegisterBusinessFormPage from "@/modules/admin/registers/pages/form/create";
import AdminRegisterBusinessEditFormPage from "@/modules/admin/registers/pages/form/[id]";
import DashboardPage from "../modules/admin/dashboard/pages/index";

import meetingRouter from "@/modules/meetings/router";
import meetingAdminRouter from "@/modules/admin/meetings/router";

export const buildRoutes = (
  isAuth: boolean,
  isAdmin: boolean
): RouteObject[] => {
  return [
    {
      path: "",
      element: (
        <QueryParamProvider
          adapter={ReactRouter6Adapter}
          options={{
            searchStringToObject: querystring.parse,
            objectToSearchString: querystring.stringify,
          }}
        >
          <Outlet />
        </QueryParamProvider>
      ),
      children: [
        {
          /*   element: <Root />, */
          children: [
            !isAdmin
              ? {
                  path: "",
                  element: isAuth ? <HomeLayout /> : <PlanesPage />,
                  children: [
                    isAuth
                      ? {
                          path: "",
                          element: <HomePageBusiness />,
                        }
                      : {},
                    {
                      path: "registro-empresa",
                      element: <RegisterBusinessPage />,
                    },
                    {
                      path: "registro-empresa/edit/:id",
                      element: <RegisterBusinessEditPage />,
                    },
                  ],
                }
              : {
                  path: "",
                  element: <HomeLayout center={false} />,
                  children: [
                    {
                      path: "",
                      element: <DashboardPage />,
                    },
                    // TODO: MIGRATE registros to /admin/registros
                    {
                      path: "registros",
                      element: (
                        <div className=" place-items-center min-h-[calc(100svh-var(--header-height))] ">
                          <Outlet />
                        </div>
                      ),
                      children: [
                        {
                          path: "",
                          element: <AdminRegisterBusinessPage />,
                        },
                        {
                          path: "form/create",
                          element: <AdminRegisterBusinessFormPage />,
                        },
                        {
                          path: "form/edit/:id",
                          element: <AdminRegisterBusinessEditFormPage />,
                        },
                      ],
                    },
                    {
                      path: "admin",
                      children: [meetingAdminRouter],
                    },
                  ],
                },
            !isAdmin
              ? {
                  path: "",
                  element: isAuth ? (
                    <HomeLayout center={false} />
                  ) : (
                    <PlanesPage />
                  ),
                  children: [meetingRouter],
                }
              : {},
            {
              element: <ProtectedRoute redirectTo="/auth/login" />,
              children: [
                {
                  path: "select-plan/:plan",
                  element: <SelectPlan />,
                },
              ],
            },
            ...planesRoutes,
          ],
        },
        {
          path: "auth",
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
          element: <Navigate to="/" />,
        },
      ],
    },
  ];
};
