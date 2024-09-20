import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Nnavbar = () => {
  return (
    <header className="sticky top-0 flex h-[var(--header-height)] items-center gap-4 border-b bg-background px-4 md:px-6">
      <nav className="hidden flex-col gap-6 text-lg font-medium md:flex md:flex-row md:items-center md:gap-5 md:text-sm lg:gap-6">
        <a href="https://tarija.upds.edu.bo/rdn" className="w-32">
          <img
            src={`${import.meta.env.PUBLIC_BASE_URL}/img/logo-negro.png`}
            alt="Logo"
          />
        </a>
      </nav>

      <div className="flex w-full items-center gap-4 md:ml-auto md:gap-2 lg:gap-4">
        <form className="ml-auto flex-1 sm:flex-initial"></form>

        <Link to="/auth/login">
          <Button>Iniciar Sesion</Button>
        </Link>
      </div>
    </header>
  );
};

export default Nnavbar;
