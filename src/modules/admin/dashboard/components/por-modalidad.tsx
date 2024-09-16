"use client";

import { TrendingUp } from "lucide-react";
import { LabelList, Pie, PieChart } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { RegisterBusiness } from "@/modules/register-business/data/schema";

export const description = "A pie chart with a label list";

const chartConfig = {
  visitors: {
    label: "Inscripciones",
  },
  virtual: {
    label: "Virtual",
    color: "hsl(var(--chart-1))",
  },
  presencial: {
    label: "Presencial",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig;

type Props = {
  registros: RegisterBusiness[];
};

export const PorModalidad: React.FC<Props> = ({ registros }) => {
  const modalidadData = registros.reduce(
    (acc, registro) => {
      if (registro.modalidadParticipacion === "Virtual") {
        acc.virtual += 1;
      } else if (registro.modalidadParticipacion === "Presencial") {
        acc.presencial += 1;
      }
      return acc;
    },
    { virtual: 0, presencial: 0 }
  );

  const chartData = [
    {
      browser: "virtual",
      visitors: modalidadData.virtual,
      fill: "var(--color-virtual)",
    },
    {
      browser: "presencial",
      visitors: modalidadData.presencial,
      fill: "var(--color-presencial)",
    },
  ];

  return (
    <Card className="flex flex-col">
      <CardHeader className="items-center pb-0">
        <CardTitle>Inscripciones por Modalidad</CardTitle>
        {/*         <CardDescription>Enero - Junio 2024</CardDescription> */}
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[250px]"
        >
          <PieChart>
            <ChartTooltip
              content={<ChartTooltipContent nameKey="visitors" hideLabel />}
            />
            <Pie data={chartData} dataKey="visitors">
              <LabelList
                dataKey="browser"
                className="fill-background"
                stroke="none"
                fontSize={12}
                formatter={(value: keyof typeof chartConfig) =>
                  chartConfig[value]?.label
                }
              />
            </Pie>
          </PieChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col gap-2 text-sm">
        {/*    <div className="flex items-center gap-2 font-medium leading-none">
          Incremento del 5.2% este mes <TrendingUp className="h-4 w-4" />
        </div> */}
        <div className="leading-none text-muted-foreground">
          Mostrando inscripciones totales de los últimos 6 meses
        </div>
      </CardFooter>
    </Card>
  );
};
