import { TrendingUp } from "lucide-react";
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";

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
import { cn } from "@/lib/utils";

interface MultipleLineChartProps {
  title?: string;
  description?: string;
  data: Array<Record<string, any>>;
  config: ChartConfig;
  xAxisKey: string;
  trendText?: string;
  trendValue?: boolean;
  footerText?: string;
  width?: number;
  height?: number;
  className?: string;
}

const MultipleLineChart: React.FC<MultipleLineChartProps> = ({
  title = "Line Chart",
  description,
  data,
  config,
  xAxisKey,
  trendText,
  trendValue = false,
  footerText,
  width,
  height,
  className,
}) => {
  return (
    <Card className={cn("border-none", className)}>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent>
        <ChartContainer config={config}>
          <LineChart
            accessibilityLayer
            data={data}
            width={width}
            height={height}
            margin={{
              left: 12,
              right: 12,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey={xAxisKey}
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <YAxis
              domain={[0, (dataMax: number) => Math.ceil(dataMax * 1.1)]} // Adds 10% above the maximum data value
              axisLine={false}
              tickLine={false}
              tickFormatter={(value) => value.toString()}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent className="border-grey-border" />}
            />
            {Object.keys(config).map((key) => (
              <Line
                key={key}
                dataKey={key}
                type="monotone"
                stroke={`var(--color-${key})`}
                strokeWidth={2}
                dot={false}
              />
            ))}
          </LineChart>
        </ChartContainer>
      </CardContent>
      {(trendText || footerText) && (
        <CardFooter>
          <div className="flex w-full items-start gap-2 text-sm">
            <div className="grid gap-2">
              {trendText && (
                <div className="flex items-center gap-2 font-medium leading-none">
                  {trendText} {trendValue && <TrendingUp className="h-4 w-4" />}
                </div>
              )}
              {footerText && (
                <div className="flex items-center gap-2 leading-none text-muted-foreground">
                  {footerText}
                </div>
              )}
            </div>
          </div>
        </CardFooter>
      )}
    </Card>
  );
};

export default MultipleLineChart;
