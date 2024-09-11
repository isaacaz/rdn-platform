import React from "react";
import { FormRegisterBussiness } from "../components/form-register-business";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const RegisterBusinessPage = () => {
  return (
    <div className="w-full max-w-3xl h-[80vh] overflow-y-scroll">
      <Card>
        <CardHeader>
          <CardTitle>Completa el Formulario</CardTitle>
          <CardDescription>
            Por favor, proporciona toda la información necesaria para procesar
            tu solicitud.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <FormRegisterBussiness />
        </CardContent>
      </Card>
    </div>
  );
};

export default RegisterBusinessPage;
