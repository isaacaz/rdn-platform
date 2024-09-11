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
import type { Plan } from "../data/model";

type Props = {
  plan: Plan;
};

const PlanDisplay: React.FC<Props> = (props) => {
  const { plan } = props;

  return (
    <Card
      key={plan.title}
      className="hover:border-primary transition-colors duration-300 cursor-pointer min-h-72 w-full lg:min-w-96 flex flex-col justify-between"
    >
      <CardHeader className="text-center pb-2 flex-1 grid place-items-center">
        <div>
          {plan.populate && (
            <Badge className="uppercase w-max self-center mb-3">
              Más popular
            </Badge>
          )}
          <CardTitle className="!mb-7">{plan.title}</CardTitle>
          <span className="font-bold text-5xl">Bs {plan.price}</span>
        </div>
      </CardHeader>

      {/*      <CardDescription className="text-center w-11/12 mx-auto">
        {plan.description}
      </CardDescription> */}

      {/*    <CardContent>
        <ul className="mt-7 space-y-2.5 text-sm">
          {plan.features.map((feature) => (
            <li key={feature} className="flex space-x-2">
              <CheckIcon className="flex-shrink-0 mt-0.5 h-4 w-4" />
              <span className="text-muted-foreground">{feature}</span>
            </li>
          ))}
        </ul>
      </CardContent> */}

      <CardFooter className="">
        <Button className="w-full ">Inscribirse</Button>
      </CardFooter>
    </Card>
  );
};

export default PlanDisplay;
