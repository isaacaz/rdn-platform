import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CheckIcon } from "lucide-react";
import Header from "../components/header";
import Comparison from "../components/comparison";
import { plans } from "../data/data";
import { StringParam, useQueryParam } from "use-query-params";
import PlanDisplay from "../components/plan-display";
import { Link } from "react-router-dom";
import Nnavbar from "../components/navbar";

export default function PlanesPage() {
  const [plan, setPlan] = useQueryParam("plan", StringParam);

  return (
    <>
      <Nnavbar />

      {/* Pricing */}
      <div className="container grid place-items-center min-h-[calc(100svh-var(--header-height))] py-20 lg:py-0">
        <div>
          {/* Title */}
          <Header />
          {/* End Title */}

          {/* Grid */}
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:items-center">
            {plans.map((plan) => (
              <Link to={`/select-plan/${plan.slug}`} key={plan.title}>
                <PlanDisplay plan={plan} />
              </Link>
            ))}
          </div>
          {/* End Grid */}
        </div>

        {/* Comparison table */}
        {/* <Comparison /> */}
        {/* End Comparison table */}
      </div>
      {/* End Pricing */}
    </>
  );
}
