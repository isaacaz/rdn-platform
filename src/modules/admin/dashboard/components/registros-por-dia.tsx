"use client";

import * as React from "react";
import { CartesianGrid, Line, LineChart, XAxis } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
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
import { format } from "date-fns";

export const description = "An interactive line chart grouped by modality";

// Example data format with modality
const chartData = [
  { date: "2024-04-01", presencial: 100, virtual: 80 },
  { date: "2024-04-02", presencial: 97, virtual: 60 },
  { date: "2024-04-03", presencial: 120, virtual: 150 },
  { date: "2024-04-04", presencial: 150, virtual: 100 },
  { date: "2024-04-05", presencial: 180, virtual: 120 },
  // ... more data
];

const chartConfig = {
  presencial: {
    label: "Presencial",
    color: "hsl(var(--chart-1))",
  },
  virtual: {
    label: "Virtual",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig;

type Props = {
  registros: RegisterBusiness[];
};

export const RegistrosPorDia: React.FC<Props> = ({ registros }) => {
  const [activeChart, setActiveChart] =
    React.useState<keyof typeof chartConfig>("presencial");

  const sortedData = registros.sort(
    (a, b) => a.date.getTime() - b.date.getTime()
  );

  const groupedData = React.useMemo(() => {
    // Group data by date and modality
    const dataByDate: Record<string, { presencial: number; virtual: number }> =
      {};

    sortedData.forEach((registro) => {
      const dateKey = format(new Date(registro.date), "yyyy-MM-dd");
      if (!dataByDate[dateKey]) {
        dataByDate[dateKey] = { presencial: 0, virtual: 0 };
      }

      if (registro.modalidadParticipacion === "Presencial") {
        dataByDate[dateKey].presencial += 1;
      } else if (registro.modalidadParticipacion === "Virtual") {
        dataByDate[dateKey].virtual += 1;
      }
    });

    return Object.entries(dataByDate).map(([date, counts]) => ({
      date,
      ...counts,
    }));
  }, [sortedData]);

  const total = React.useMemo(
    () => ({
      presencial: groupedData.reduce((acc, curr) => acc + curr.presencial, 0),
      virtual: groupedData.reduce((acc, curr) => acc + curr.virtual, 0),
    }),
    [groupedData]
  );

  return (
    <Card>
      <CardHeader className="flex flex-col items-stretch space-y-0 border-b p-0 sm:flex-row">
        <div className="flex flex-1 flex-col justify-center gap-1 px-6 py-5 sm:py-6">
          <CardTitle>Inscripciones por Día y Modalidad</CardTitle>
          {/* <CardDescription>Inscripciones por Día y Modalidad</CardDescription> */}
        </div>
        <div className="flex">
          {["presencial", "virtual"].map((key) => {
            const chart = key as keyof typeof chartConfig;
            return (
              <button
                type="button"
                key={chart}
                data-active={activeChart === chart}
                className="flex flex-1 flex-col justify-center gap-1 border-t px-6 py-4 text-left even:border-l data-[active=true]:bg-muted/50 sm:border-l sm:border-t-0 sm:px-8 sm:py-6"
                onClick={() => setActiveChart(chart)}
              >
                <span className="text-xs text-muted-foreground">
                  {chartConfig[chart].label}
                </span>
                <span className="text-lg font-bold leading-none sm:text-3xl">
                  {total[key as keyof typeof total].toLocaleString()}
                </span>
              </button>
            );
          })}
        </div>
      </CardHeader>
      <CardContent className="px-2 sm:p-6">
        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-[250px] w-full"
        >
          <LineChart data={groupedData} width={500} height={300}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />

            <ChartTooltip
              content={
                <ChartTooltipContent
                  className="w-[150px]"
                  nameKey="views"
                  labelFormatter={(value) => {
                    return new Date(value).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    });
                  }}
                />
              }
            />

            <Line
              type="monotone"
              dataKey={activeChart}
              stroke={chartConfig[activeChart].color}
              dot={false}
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
};
