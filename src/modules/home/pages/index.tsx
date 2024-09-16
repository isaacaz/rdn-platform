import { Button } from "@/components/ui/button";
import { useAuth } from "@/modules/auth/hooks/use-auth";
import React from "react";
import PendingPayment from "../views/pending-payment";
import { useRegisterBusinesss } from "@/modules/register-business/hooks/use-register-business";
import PendingRegister from "@/modules/register-business/views/pending-register";
import Loader from "@/components/custom/loader";

const HomePageBusiness = () => {
  const { user } = useAuth();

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

  if (registeredBussinesQuery.isLoading) return <Loader />;
  if (registeredBussinesQuery.isPending) return <Loader />;
  if (registeredBussinesQuery.isError) return <h1>__ERROR_</h1>;

  const isSubmitRegister = data.length > 0;

  return (
    <div className="container  ">
      {isSubmitRegister ? (
        <PendingRegister registerBusiness={data[0]} />
      ) : (
        <PendingPayment />
      )}
    </div>
  );
};

export default HomePageBusiness;
