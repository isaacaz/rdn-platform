import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { buildRoutes } from "./routes/routers";
import { useEffect } from "react";
import { Toaster } from "react-hot-toast";
import { onAuthStateChanged } from "firebase/auth";
import { useAuthStore } from "./store/use-auth-store";
import { FirebaseAuth } from "./firebase/config";
import { useAuth } from "./modules/auth/hooks/use-auth";
import Loader from "./components/custom/loader";
import { TooltipProvider } from "./components/ui/tooltip";

const App = () => {
  const { status, onLogout, onRefresh, user } = useAuth();

  useEffect(() => {
    let authState: any = null;

    if (authState) authState();

    authState = onAuthStateChanged(FirebaseAuth, async (user) => {
      if (status === "in progress") return;
      if (!user) return onLogout();
      onRefresh(user);
    });

    return () => {
      authState();
    };
  }, [status]);

  if (status === "pending") return <Loader fullScreen />;

  const routes = buildRoutes(
    status === "authenticated",
    user.profile?.rol === "administrador"
  );

  const router = createBrowserRouter(routes, {
    basename: import.meta.env.PUBLIC_BASE_URL,
  });

  return (
    <>
      <TooltipProvider delayDuration={0}>
        <RouterProvider router={router} />
      </TooltipProvider>

      <Toaster />
    </>
  );
};

export default App;
