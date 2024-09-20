import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CurrentPlan } from "@/modules/home/components/current-plan";
import { plans } from "@/modules/planes/data/data";
import { FormRegisterBussiness } from "@/modules/register-business/components/form-register-business";
import { useAppStore } from "@/store/use-app-store";

const AdminRegisterBusinessFormPage = () => {
  const { selectedPlan, setSelectedPlan } = useAppStore();

  if (!selectedPlan) {
    setSelectedPlan(plans[0].slug);
  }

  const plan = plans.find((plan) => plan.slug === selectedPlan) || plans[0];

  return (
    <div className=" grid gap-8 place-items-center min-h-[calc(100svh-var(--header-height))] ">
      <div className="grid lg:grid-cols-2 w-full">
        <CurrentPlan plan={plan} className="w-full max-w-2xl" />
        <div className="w-full max-w-3xl h-[80vh] overflow-y-scroll mx-auto">
          <Card className="w-full">
            <CardHeader>
              <CardTitle>Completa el Formulario</CardTitle>
              <CardDescription>
                Por favor, proporciona toda la información necesaria para
                procesar tu solicitud.
              </CardDescription>
            </CardHeader>

            <CardContent>
              <FormRegisterBussiness onSubmitRedirect="/registros" />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AdminRegisterBusinessFormPage;
