import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { plans } from "@/modules/planes/data/data";
import { Plan } from "@/modules/planes/data/model";
import { useAppStore } from "@/store/use-app-store";
import { Check, Download } from "lucide-react";

type Props = {
  plan: Plan;
} & React.HtmlHTMLAttributes<HTMLDivElement>;

export const CurrentPlan: React.FC<Props> = (props) => {
  const { plan, className, ...rest } = props;
  const { title, price } = plan;

  const { setSelectedPlan } = useAppStore();

  return (
    <Card {...rest} className={cn(["w-full mx-auto", className])}>
      <CardHeader>
        <CardTitle className="text-2xl  text-center max-w-md mx-auto">
          Actualmente tienes el plan <span className="font-bold">{title} </span>
          seleccionado
        </CardTitle>
        <CardDescription className="text-center">
          Elige el plan que mejor se adapte a tus necesidades y mejora tu
          experiencia.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-3">
          {plans.map((planItem) => (
            <button
              type="button"
              key={planItem.title}
              className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4 shadow w-full"
              onClick={() => setSelectedPlan(planItem.slug)}
            >
              <Checkbox checked={planItem.slug === plan.slug} />
              <Label>
                {planItem.title} - Bs {planItem.price}
              </Label>
            </button>
          ))}
        </div>
      </CardContent>
      <CardFooter></CardFooter>
    </Card>
  );
};

/* import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { plans } from "@/modules/planes/data/data";
import { Plan } from "@/modules/planes/data/model";
import { Check, Download } from "lucide-react";

type Props = {
  plan: Plan;
} & React.HtmlHTMLAttributes<HTMLDivElement>;

export const CurrentPlan: React.FC<Props> = (props) => {
  const { plan, className, ...rest } = props;
  const { title, price } = plan;
  return (
    <Card {...rest} className={cn(["w-full mx-auto", className])}>
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-center">
          {title}
        </CardTitle>
        <CardDescription className="text-center">Bs {price}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4 shadow">
          {plans}
          <Checkbox
            checked={true}
            //onCheckedChange={field.onChange}
          />

          <div className="space-y-1 leading-none">
            <Label>Use different settings for my mobile devices</Label>

            <p>You can manage your mobile notifications in the </p>
          </div>
        </div>
      </CardContent>
      <CardFooter></CardFooter>
    </Card>
  );
};
 */
