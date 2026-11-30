import { Card, CardContent, CardHeader, CardTitle } from "@/components/UI/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/UI/chart";
import type { IPropertyTypeCount } from "@/interfaces";
import { Label, Pie, PieChart } from "recharts";

const TYPE_COLORS: Record<string, string> = {
  Apartment: "#0b4f4a",
  Villa: "#a87b4f",
  Shop: "#9bc4b0",
  Land: "#7a6a8f",
};

const FALLBACK_COLOR = "#9ca3af";

const chartConfig = {
  count: { label: "Properties" },
} satisfies ChartConfig;

interface IProps {
  className?: string;
  data: IPropertyTypeCount[];
}

const PropertiesByTypeChart = ({ className, data }: IProps) => {
  const chartData = data.map((item) => ({
    ...item,
    fill: TYPE_COLORS[item.type] ?? FALLBACK_COLOR,
  }));
  const total = chartData.reduce((sum, item) => sum + item.count, 0);

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>Properties by Type</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-64 w-full">
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel nameKey="type" />}
            />
            <Pie
              data={chartData}
              dataKey="count"
              nameKey="type"
              innerRadius={55}
              strokeWidth={4}
            >
              <Label
                content={({ viewBox }) => {
                  if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                    return (
                      <text
                        x={viewBox.cx}
                        y={viewBox.cy}
                        textAnchor="middle"
                        dominantBaseline="middle"
                      >
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) - 4}
                          className="fill-foreground text-3xl font-bold"
                        >
                          {total}
                        </tspan>
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) + 20}
                          className="fill-muted-foreground text-sm"
                        >
                          Properties
                        </tspan>
                      </text>
                    );
                  }
                }}
              />
            </Pie>
          </PieChart>
        </ChartContainer>
        <div className="flex justify-center gap-4">
          {chartData.map((item) => {
            return (
              <div key={item.type} className="flex items-center gap-2 text-sm">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: item.fill }}
                />
                {item.type}
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};

export default PropertiesByTypeChart;
