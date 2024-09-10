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

export default function PlanesPage() {
  const [plan, setPlan] = useQueryParam("plan", StringParam);

  return (
    <>
      {/* Pricing */}
      <div className="container py-24 lg:py-32">
        {/* Title */}
        <Header />
        {/* End Title */}

        {/* Grid */}
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:items-center">
          {plans.map((plan) => (
            <Card key={plan.title} className="border-primary">
              <CardHeader className="text-center pb-2">
                <Badge className="uppercase w-max self-center mb-3">
                  Más popular
                </Badge>
                <CardTitle className="!mb-7">{plan.title}</CardTitle>
                <span className="font-bold text-5xl">Bs {plan.price}</span>
              </CardHeader>

              <CardDescription className="text-center w-11/12 mx-auto">
                {plan.description}
              </CardDescription>

              <CardContent>
                <ul className="mt-7 space-y-2.5 text-sm">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex space-x-2">
                      <CheckIcon className="flex-shrink-0 mt-0.5 h-4 w-4" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter>
                <Button className="w-full">Inscribirse</Button>
              </CardFooter>
            </Card>
          ))}

          {/* Card 
          <Card>
            <CardHeader className="text-center pb-2">
              <CardTitle className="mb-7">EXPO SUR 2024</CardTitle>
              <span className="font-bold text-5xl">Bs 100</span>
            </CardHeader>
            <CardDescription className="text-center">
              Participa en la Rueda de Negocios
            </CardDescription>
            <CardContent>
              <ul className="mt-7 space-y-2.5 text-sm">
                <li className="flex space-x-2">
                  <CheckIcon className="flex-shrink-0 mt-0.5 h-4 w-4" />
                  <span className="text-muted-foreground">
                    Acceso a todas las conferencias
                  </span>
                </li>
                <li className="flex space-x-2">
                  <CheckIcon className="flex-shrink-0 mt-0.5 h-4 w-4" />
                  <span className="text-muted-foreground">
                    Networking básico
                  </span>
                </li>
                <li className="flex space-x-2">
                  <CheckIcon className="flex-shrink-0 mt-0.5 h-4 w-4" />
                  <span className="text-muted-foreground">
                    Material promocional
                  </span>
                </li>
              </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full" variant={"outline"}>
                Inscribirse
              </Button>
            </CardFooter>
          </Card>
           End Card */}

          {/* Card
          <Card className="border-primary">
            <CardHeader className="text-center pb-2">
              <Badge className="uppercase w-max self-center mb-3">
                Más popular
              </Badge>
              <CardTitle className="!mb-7">BUSINESS</CardTitle>
              <span className="font-bold text-5xl">Bs 200</span>
            </CardHeader>
            <CardDescription className="text-center w-11/12 mx-auto">
              Plan ideal para negocios emergentes
            </CardDescription>

            <CardContent>
              <ul className="mt-7 space-y-2.5 text-sm">
                <li className="flex space-x-2">
                  <CheckIcon className="flex-shrink-0 mt-0.5 h-4 w-4" />
                  <span className="text-muted-foreground">
                    Acceso a todas las conferencias y paneles
                  </span>
                </li>
                <li className="flex space-x-2">
                  <CheckIcon className="flex-shrink-0 mt-0.5 h-4 w-4" />
                  <span className="text-muted-foreground">
                    Networking avanzado
                  </span>
                </li>
                <li className="flex space-x-2">
                  <CheckIcon className="flex-shrink-0 mt-0.5 h-4 w-4" />
                  <span className="text-muted-foreground">
                    Asesoría personalizada
                  </span>
                </li>
              </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full">Inscribirse</Button>
            </CardFooter>
          </Card>
          End Card */}

          {/* Card 
          <Card>
            <CardHeader className="text-center pb-2">
              <CardTitle className="mb-7">STAND</CardTitle>
              <span className="font-bold text-5xl">Bs 400</span>
            </CardHeader>
            <CardDescription className="text-center w-11/12 mx-auto">
              Perfecto para empresas en expansión
            </CardDescription>
            <CardContent>
              <ul className="mt-7 space-y-2.5 text-sm">
                <li className="flex space-x-2">
                  <CheckIcon className="flex-shrink-0 mt-0.5 h-4 w-4" />
                  <span className="text-muted-foreground">
                    Espacio para un stand de promoción
                  </span>
                </li>
                <li className="flex space-x-2">
                  <CheckIcon className="flex-shrink-0 mt-0.5 h-4 w-4" />
                  <span className="text-muted-foreground">
                    Acceso VIP a eventos
                  </span>
                </li>
                <li className="flex space-x-2">
                  <CheckIcon className="flex-shrink-0 mt-0.5 h-4 w-4" />
                  <span className="text-muted-foreground">
                    Promoción en material oficial
                  </span>
                </li>
              </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full" variant={"outline"}>
                Inscribirse
              </Button>
            </CardFooter>
          </Card>
           End Card */}
        </div>
        {/* End Grid */}

        {/* Comparison table */}
        {/* <Comparison /> */}
        {/* End Comparison table */}
      </div>
      {/* End Pricing */}
    </>
  );
}
