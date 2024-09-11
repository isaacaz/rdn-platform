import { RegisterState } from "@/modules/home/components/register-state";
import React from "react";
import { RegisterBusiness } from "../data/schema";

type Props = {
  registerBusiness: RegisterBusiness;
};
const PendingRegister: React.FC<Props> = ({ registerBusiness }) => {
  return (
    <div className="max-w-xl mx-auto">
      <RegisterState registerBusiness={registerBusiness} />
    </div>
  );
};

export default PendingRegister;
