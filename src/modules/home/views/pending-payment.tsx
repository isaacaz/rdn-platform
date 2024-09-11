import React from "react";
import { PaymentDisplay } from "../components/payment-display";
import { plans } from "@/modules/planes/data/data";
import { CurrentPlan } from "../components/current-plan";
import { useAppStore } from "@/store/use-app-store";

const PendingPayment = () => {
  const { selectedPlan, setSelectedPlan } = useAppStore();

  if (!selectedPlan) {
    setSelectedPlan(plans[0].slug);
  }

  const plan = plans.find((plan) => plan.slug === selectedPlan) || plans[0];

  return (
    <div className="lg:flex gap-14 py-10 lg:py-0">
      <CurrentPlan plan={plan} className="flex-[700px_0_0] mb-10 lg:mb-0" />
      <PaymentDisplay plan={plan} />
    </div>
  );
};

export default PendingPayment;
