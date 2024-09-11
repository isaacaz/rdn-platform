import { plans } from "@/modules/planes/data/data";
import { useAppStore } from "@/store/use-app-store";
import React, { useEffect } from "react";
import { Navigate, useParams } from "react-router-dom";

const SelectPlan = () => {
  const params = useParams<{ plan: string }>();
  const { setSelectedPlan } = useAppStore();

  if (!params.plan) return <Navigate to="/" replace />;

  useEffect(() => {
    if (plans.find((plan) => plan.slug === params.plan)) {
      setSelectedPlan(params.plan);
    }
  }, [params]);

  return <Navigate to="/" />;
};

export default SelectPlan;
