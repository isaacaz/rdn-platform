import { useAuthStore } from "@/store/use-auth-store";
import { Outlet, Navigate, useLocation } from "react-router-dom";
import queryString from "query-string";

type ProtectedRouteProps = {
  redirectTo?: string;
};

const ProtectedRoute: React.FC<
  React.PropsWithChildren<ProtectedRouteProps>
> = ({ redirectTo = "/", children }) => {
  const location = useLocation();
  const { user } = useAuthStore();
  const isAllowed = Object.keys(user).length > 0;
  const isAuthRoute = location.pathname.includes("/auth");

  const currentQueryParams = queryString.parse(location.search);
  console.log("🚀 ~ currentQueryParams:", currentQueryParams);

  const queryParams = queryString.stringify({
    ...currentQueryParams,
    callbackUrl: location.pathname,
  });

  if (!isAllowed && !isAuthRoute) {
    return (
      <Navigate
        to={`${redirectTo}?${queryParams}`} /* CONCATEINAR MAS QUERY STRINGS SI HAY EN LA URL */
        replace
      />
    );
  }

  if (isAllowed && isAuthRoute) {
    return <Navigate to={"/"} replace />;
  }

  return children ? children : <Outlet />;
};

export default ProtectedRoute;
