import React from "react";
import { PaymentDisplay } from "../components/payment-display";
import { plans } from "@/modules/planes/data/data";

const PendingPayment = () => {
  return (
    <>
      <PaymentDisplay plan={plans[0]} />
    </>
  );
};

export default PendingPayment;
