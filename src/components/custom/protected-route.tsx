import { useAuthStore } from "@/store/use-auth-store";
import { Outlet, Navigate, useLocation } from "react-router-dom";

type ProtectedRouteProps = {
  redirectTo?: string;
};

const ProtectedRoute: React.FC<
  React.PropsWithChildren<ProtectedRouteProps>
> = ({ redirectTo = "/", children }) => {
  const location = useLocation();
  const { user } = useAuthStore();
  const isAllowed = user;
  const isAuthRoute = location.pathname.includes("/auth");

  if (!isAllowed && !isAuthRoute) {
    return (
      <Navigate to={`${redirectTo}?callbackUrl=${location.pathname}`} replace />
    );
  }

  if (isAllowed && isAuthRoute) {
    return <Navigate to={"/"} replace />;
  }

  return children ? children : <Outlet />;
};

export default ProtectedRoute;
