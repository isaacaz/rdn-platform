import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { Link, useSearchParams } from "react-router-dom";
import { LoginAuthForm } from "../../components/login-auth-form";
import {
  Credenza,
  CredenzaBody,
  CredenzaClose,
  CredenzaContent,
  CredenzaDescription,
  CredenzaFooter,
  CredenzaHeader,
  CredenzaTitle,
  CredenzaTrigger,
} from "@/components/ui/credenza";
import { useEffect, useState } from "react";

export default function LoginPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isOpenDialog, setisOpenDialog] = useState(false);

  const callbackUrl = searchParams.get("callbackUrl");

  const isSelectingPlan = callbackUrl?.includes("select-plan");

  useEffect(() => {
    if (isSelectingPlan) {
      setisOpenDialog(true);
    }
  }, []);

  return (
    <>
      <Credenza open={isOpenDialog} onOpenChange={setisOpenDialog}>
        <CredenzaContent>
          <CredenzaHeader>
            <CredenzaTitle>Registro</CredenzaTitle>
            <CredenzaDescription>
              Para proceder con tu registro, es necesario iniciar sesión.
            </CredenzaDescription>
          </CredenzaHeader>
          <CredenzaBody>
            <img
              src={`${import.meta.env.PUBLIC_BASE_URL}/img/logo-negro.png`}
              alt="Logo"
              className="my-6"
            />
            Por favor, inicie sesión en su cuenta para continuar con el proceso
            de registro.
          </CredenzaBody>
          <CredenzaFooter>
            <CredenzaClose asChild>
              <button
                type="button"
                onClick={() => {
                  setisOpenDialog(false);
                }}
              >
                Cerrar
              </button>
            </CredenzaClose>
          </CredenzaFooter>
        </CredenzaContent>
      </Credenza>

      <div className="container relative  h-svh flex-col items-center justify-center grid lg:max-w-none lg:grid-cols-2 lg:px-0">
        <Link
          to="/"
          className={cn(
            buttonVariants({ variant: "ghost" }),
            "absolute right-4 top-4 md:right-8 md:top-8"
          )}
        >
          Inicio
        </Link>
        <div className="relative hidden h-full flex-col bg-muted p-10 text-white dark:border-r lg:flex">
          <img
            src="https://www.cainco.org.bo/empresaydesarrollo/wp-content/uploads/2019/09/rn.jpg"
            alt=""
            className="absolute inset-0 object-cover w-full h-full"
          />
          <div className="absolute inset-0 bg-red-900 bg-opacity-80" />
          <div className="relative z-20 flex items-center text-lg font-medium">
            <img
              src={`${import.meta.env.PUBLIC_BASE_URL}/img/logo-white.png`}
              alt="Logo"
              className="w-40"
            />
          </div>
          <div className="relative z-20 mt-auto">
            <blockquote className="space-y-2">
              <p className="text-lg">
                &ldquo;La Rueda de Negocios me ha proporcionado oportunidades
                valiosas para conectar con socios y clientes potenciales en un
                entorno profesional y dinámico.&rdquo;
              </p>
              <footer className="text-sm">Javier Martínez</footer>
            </blockquote>
          </div>
        </div>
        <div className="lg:p-8">
          <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
            <div className="flex flex-col space-y-2 text-center">
              <h1 className="text-2xl font-semibold tracking-tight">
                Inicia Sesión
              </h1>
              <p className="text-sm text-muted-foreground">
                Introduce tu email y contraseña para acceder al evento
              </p>
            </div>
            <LoginAuthForm />
            <p className="px-8 text-center text-sm text-muted-foreground">
              Al hacer clic en continuar, aceptas nuestros{" "}
              <Link
                to="/terms"
                className="underline underline-offset-4 hover:text-primary"
              >
                Términos de Servicio
              </Link>{" "}
              y nuestra{" "}
              <Link
                to="/privacy"
                className="underline underline-offset-4 hover:text-primary"
              >
                Política de Privacidad
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
