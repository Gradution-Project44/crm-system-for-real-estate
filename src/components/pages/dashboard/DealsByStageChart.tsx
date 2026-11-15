import { Card, CardContent, CardHeader, CardTitle } from "@/components/UI/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/UI/chart";
import type { IStageDeals } from "@/interfaces";
import { Bar, BarChart, LabelList, XAxis, YAxis } from "recharts";

const chartConfig = {
  deals: { label: "Deals" },
  negotiation: { label: "Negotiation", color: "#d4a24c" },
  agreed: { label: "Agreed", color: "#5b84a8" },
  won: { label: "Won", color: "#4a9068" },
  lost: { label: "Lost", color: "#c2554f" },
} satisfies ChartConfig;

interface IProps {
  data: IStageDeals[];
  className?: string;
}

const DealsByStageChart = ({ className, data }: IProps) => {
  const chartData = data.map((item) => ({
    ...item,
    fill: `var(--color-${item.stage})`,
  }));

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>Deals by Stage</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-64 w-full">
          <BarChart data={chartData} layout="vertical" margin={{ right: 32 }}>
            <YAxis
              dataKey="stage"
              type="category"
              tickLine={false}
              axisLine={false}
              width={100}
              tickFormatter={(v) =>
                chartConfig[v as keyof typeof chartConfig]?.label
              }
            />
            <XAxis type="number" hide />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Bar dataKey="deals" radius={5} barSize={32}>
              <LabelList dataKey="deals" position="right" />
            </Bar>
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
};

export default DealsByStageChart;
