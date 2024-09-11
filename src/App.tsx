import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { buildRoutes } from "./routes/routers";
import { useEffect } from "react";
import { Toaster } from "react-hot-toast";
import { onAuthStateChanged } from "firebase/auth";
import { useAuthStore } from "./store/use-auth-store";
import { FirebaseAuth } from "./firebase/config";
import { useAuth } from "./modules/auth/hooks/use-auth";

const App = () => {
  const { status, onLogout, onRefresh } = useAuth();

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

  console.log("🚀 ~ App ~ status:", status);
  if (status === "pending") return <h1>__LOADING__</h1>;

  const routes = buildRoutes(status === "authenticated");

  const router = createBrowserRouter(routes);

  return (
    <>
      <RouterProvider router={router} />

      <Toaster />
    </>
  );
};

export default App;
