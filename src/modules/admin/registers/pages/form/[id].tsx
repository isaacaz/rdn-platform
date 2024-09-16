import React from "react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useParams } from "react-router-dom";

import Loader from "@/components/custom/loader";
import { useRegisterBusiness } from "@/modules/register-business/hooks/use-register-business";
import { FormRegisterBussiness } from "@/modules/register-business/components/form-register-business";

const AdminRegisterBusinessEditFormPage = () => {
  const params = useParams<{ id: string }>();

  const registeredBussinesQuery = useRegisterBusiness(params.id || "");

  const data = registeredBussinesQuery.data;

  if (registeredBussinesQuery.isLoading) return <Loader />;
  if (registeredBussinesQuery.isPending) return <Loader />;
  if (registeredBussinesQuery.isError) return <h1>__ERROR_</h1>;
  if (!data) return <h1>__ERROR_</h1>;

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
          <FormRegisterBussiness initialData={data} />
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminRegisterBusinessEditFormPage;
