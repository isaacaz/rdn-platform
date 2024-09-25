import { useAppStore } from "@/store/use-app-store";
import { useAuthStore } from "@/store/use-auth-store";
import React from "react";
import { Outlet } from "react-router-dom";

const LayoutMeeting = () => {
  const { currentInscription } = useAppStore();
  const { user } = useAuthStore();

  if (!user.profile?.rol && !currentInscription) {
    return (
      <h1>NECESITAS TENER APROBADO TU INSCRIPCION PARA REALIZAR REUNIONES</h1>
    );
  }

  return <Outlet />;
};

export default LayoutMeeting;
