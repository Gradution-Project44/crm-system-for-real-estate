import { Card, CardContent, CardHeader, CardTitle } from "@/components/UI/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/UI/chart";
import type { IMonthlyDeals } from "@/interfaces";
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";

const chartConfig = {
  deals: { label: "Deals", color: "#0b4f4a" },
} satisfies ChartConfig;

interface IProps {
  className?: string;
  data: IMonthlyDeals[];
}

const DealsOverTimeChart = ({ className, data }: IProps) => {
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>Deals Over Time</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-64 w-full">
          <LineChart data={data} margin={{ left: 8, right: 32 }}>
            <CartesianGrid vertical={false} stroke="#e2ddd2" />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              padding={{ left: 16, right: 16 }}
            />
            <YAxis
              allowDecimals={false}
              tickLine={false}
              axisLine={false}
              width={32}
              tickMargin={8}
              domain={[0, (max: number) => max + 1]}
            />
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            <Line
              dataKey="deals"
              type="monotone"
              stroke="var(--color-deals)"
              strokeWidth={2}
              dot={{ fill: "var(--color-deals)" }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
};

export default DealsOverTimeChart;
