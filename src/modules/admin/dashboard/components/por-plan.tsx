"use client";

import { TrendingUp } from "lucide-react";
import { Bar, BarChart, CartesianGrid, Text, XAxis } from "recharts";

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
import { useCallback, useState } from "react";

export const description = "A bar chart";

const chartConfig = {
  basico: {
    label: "Básico",
    color: "hsl(var(--chart-1))",
  },
  premium: {
    label: "Premium",
    color: "hsl(var(--chart-2))",
  },
  empresarial: {
    label: "Empresarial",
    color: "hsl(var(--chart-3))",
  },
} satisfies ChartConfig;

type Props = {
  registros: RegisterBusiness[];
};

export default function EllipsisAxisTick({ maxLines = 3, payload, ...rest }) {
  const [text, setText] = useState(payload.value);
  const [suffix, setSuffix] = useState("");

  const measuredRef = useCallback(
    (node) => {
      if (node === null) {
        return;
      }
      let { wordsByLines } = node.state;
      let biggestLine = wordsByLines.reduce((a, b) =>
        a.width > b.width ? a : b
      );
      let tempText = text;
      const tempSuffix =
        wordsByLines.length > maxLines || biggestLine.width > rest.width
          ? "…"
          : "";

      while (wordsByLines.length > maxLines || biggestLine.width > rest.width) {
        tempText = tempText.slice(0, -1);
        wordsByLines = node.getWordsByLines(
          {
            ...rest,
            children: tempText + tempSuffix,
          },
          true
        );
        biggestLine = wordsByLines.reduce((a, b) =>
          a.width > b.width ? a : b
        );
      }

      if (tempText !== text) {
        setText(tempText);
        setSuffix(tempSuffix);
      }
    },
    [maxLines, rest, text]
  );

  return (
    <g>
      <Text {...rest} ref={measuredRef}>
        awda
      </Text>
      <title>{payload.value}</title>
    </g>
  );
}

export const PorPlan: React.FC<Props> = ({ registros }) => {
  // Procesar los datos que vienen por las props
  const planData = registros.reduce(
    (acc, registro) => {
      if (registro.plan === "Empresas Participantes EXPOSUR") {
        acc.basico += 1;
      } else if (registro.plan === "Público en General") {
        acc.premium += 1;
      } else if (registro.plan === "Empresa con stand Rueda de Negocios") {
        acc.empresarial += 1;
      }
      return acc;
    },
    { basico: 0, premium: 0, empresarial: 0 }
  );

  const chartData = [
    { plan: "Emp. Part. EXPOSUR", total: planData.basico },
    { plan: "Público Gral", total: planData.premium },
    {
      plan: "Emp. Stand Rueda:",
      total: planData.empresarial,
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Inscripciones por Plan</CardTitle>
        {/* <CardDescription>Enero - Junio 2024</CardDescription> */}
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <BarChart accessibilityLayer data={chartData}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="plan"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.slice(0, 10)}

              //angle={-45}
              /* textAnchor="end"
              className="max-w-3 truncate" */
              //tick={<Text>HOLA</Text>}
              /* tickSize={10} */
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel nameKey="plan" />}
            />
            <Bar dataKey="total" fill="var(--color-basico)" radius={8} />
          </BarChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col items-start gap-2 text-sm">
        {/* <div className="flex gap-2 font-medium leading-none">
          Incremento del 5.2% este mes <TrendingUp className="h-4 w-4" />
        </div> */}
        <div className="leading-none text-muted-foreground">
          Inscripciones totales por plan
        </div>
      </CardFooter>
    </Card>
  );
};
