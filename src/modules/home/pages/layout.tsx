import { Button } from "@/components/ui/button";
import { useAuth } from "@/modules/auth/hooks/use-auth";
import { Link, Outlet } from "react-router-dom";
import { CircleUser, Menu, Package2, Search } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import React, { Suspense, useEffect } from "react";
import { useRegisterBusinesss } from "@/modules/register-business/hooks/use-register-business";
import Loader from "@/components/custom/loader";
import { useAppStore } from "@/store/use-app-store";
import { Icons } from "@/components/icons";
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip";

type Props = {
  center?: boolean;
};

const HomeLayout: React.FC<Props> = ({ center = true }) => {
  const { user, onLogout } = useAuth();

  const isAdmin = !!user.profile?.rol;

  return (
    <div>
      {/*   HomePageBusiness awd awdaw
      <Button onClick={onLogout}>LOGOUT</Button> */}
      <header className="sticky z-50 top-0 flex h-[var(--header-height)] items-center gap-4 border-b bg-background px-4 md:px-6">
        <nav className="hidden flex-col gap-6 text-lg font-medium md:flex md:flex-row md:items-center md:gap-5 md:text-sm lg:gap-6">
          <Link to="/" className="w-32">
            <img
              src={`${import.meta.env.PUBLIC_BASE_URL}/img/logo-negro.png`}
              alt="Logo"
            />
          </Link>
          <Link
            to="/"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            Inicio
          </Link>

          <Link
            to={`${isAdmin ? "/admin" : ""}/reuniones`}
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            Reuniones
          </Link>

          {isAdmin && (
            <Link
              to="/registros"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              Inscripciones
            </Link>
          )}
        </nav>
        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              className="shrink-0 md:hidden"
            >
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle navigation menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left">
            <nav className="grid gap-6 text-lg font-medium">
              <Link to="/" className="w-32">
                <img
                  src={`${import.meta.env.PUBLIC_BASE_URL}/img/logo-negro.png`}
                  alt="Logo"
                />
              </Link>
              <Link
                to="/"
                className="text-muted-foreground hover:text-foreground"
              >
                Inicio
              </Link>

              {isAdmin && (
                <Link
                  to="/registros"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  Inscripciones
                </Link>
              )}

              <Link
                to={`${isAdmin ? "/admin" : ""}/reuniones`}
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                Reuniones
              </Link>
            </nav>
          </SheetContent>
        </Sheet>
        <div className="flex w-full items-center gap-4 md:ml-auto md:gap-2 lg:gap-4">
          <form className="ml-auto flex-1 sm:flex-initial">{user.email}</form>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="secondary" size="icon" className="rounded-full">
                <CircleUser className="h-5 w-5" />
                <span className="sr-only">Toggle user menu</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Mi cuenta</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={() => {
                  onLogout();
                }}
              >
                Cerrar Sesión
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      <main
        className={cn([
          " bg-muted/40 min-h-[calc(100svh-var(--header-height))] ",
          center && "grid place-items-center",
        ])}
      >
        <Suspense fallback={<Loader fullScreen />}>
          <LayoutData>
            <Outlet />
          </LayoutData>
        </Suspense>
      </main>

      <div className="fixed bottom-4 right-4">
        <Tooltip>
          <TooltipTrigger asChild>
            <a
              href="https://api.whatsapp.com/send?phone=59169302080&text=%C2%A1Hola%21+%C2%BFC%C3%B3mo+podemos+ayudarte%3F"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icons.whatsapp className="size-14" />
            </a>
          </TooltipTrigger>

          <TooltipContent side="left">
            Necesitas ayuda? Contactanos por WhatsApp
          </TooltipContent>
        </Tooltip>
      </div>
    </div>
  );
};

const LayoutData: React.FC<React.PropsWithChildren> = ({ children }) => {
  const { user } = useAuth();
  const { setCurrentInscription } = useAppStore();

  const registeredBussinesQuery = useRegisterBusinesss({
    where: [
      {
        field: "idUser",
        operator: "==",
        value: user.email,
      },
    ],
  });

  const data = registeredBussinesQuery.data || [];

  useEffect(() => {
    if (data) {
      const activeRegister = data.find(
        (register) => register.estado === "Aprobado"
      );
      if (activeRegister) setCurrentInscription(activeRegister);
    }
  }, [data]);

  if (registeredBussinesQuery.isLoading) return <Loader />;
  if (registeredBussinesQuery.isPending) return <Loader />;
  if (registeredBussinesQuery.isError) return <h1>__ERROR_</h1>;

  return <>{children}</>;
};

export default HomeLayout;
