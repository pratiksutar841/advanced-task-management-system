'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from '@/components/ui/chart';
import { useTasks } from '@/hooks/use-tasks';
import { Label, Pie, PieChart } from 'recharts';
import { Skeleton } from '../ui/skeleton';

export default function TaskStatusChart() {
  const { tasks, loading } = useTasks();

  const statusCounts = {
    'To Do': tasks.filter((t) => t.status === 'To Do').length,
    'In Progress': tasks.filter((t) => t.status === 'In Progress').length,
    'Completed': tasks.filter((t) => t.status === 'Completed').length,
  };

  const chartData = Object.entries(statusCounts).map(([status, count]) => ({
    status,
    count,
    fill: `var(--color-${status.toLowerCase().replace(' ', '')})`,
  }));

  const chartConfig = {
    count: {
      label: 'Tasks',
    },
    todo: {
      label: 'To Do',
      color: 'hsl(var(--chart-4))',
    },
    inprogress: {
      label: 'In Progress',
      color: 'hsl(var(--chart-2))',
    },
    completed: {
      label: 'Completed',
      color: 'hsl(var(--primary))',
    },
  };

  const totalTasks = tasks.length;
  
  if (loading) {
     return (
        <Card className="flex flex-col lg:col-span-3">
            <CardHeader className="items-center pb-0">
                <Skeleton className="h-6 w-48" />
                <Skeleton className="h-4 w-56 mt-1" />
            </CardHeader>
            <CardContent className="flex-1 pb-0">
                <Skeleton className="w-full h-[250px] rounded-full" />
            </CardContent>
        </Card>
     )
  }

  return (
    <Card className="flex flex-col lg:col-span-3">
      <CardHeader className="items-center pb-0">
        <CardTitle>Task Status Distribution</CardTitle>
        <CardDescription>Across all your tasks</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[300px]"
        >
          <PieChart>
            <ChartTooltip content={<ChartTooltipContent nameKey="status" hideLabel />} />
            <Pie data={chartData} dataKey="count" nameKey="status" innerRadius="60%" strokeWidth={5}>
              <Label
                content={({ viewBox }) => {
                  if (viewBox && 'cx' in viewBox && 'cy' in viewBox) {
                    return (
                      <text
                        x={viewBox.cx}
                        y={viewBox.cy}
                        textAnchor="middle"
                        dominantBaseline="middle"
                      >
                        <tspan
                          x={viewBox.cx}
                          y={viewBox.cy}
                          className="fill-foreground text-3xl font-bold"
                        >
                          {totalTasks.toLocaleString()}
                        </tspan>
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) + 24}
                          className="fill-muted-foreground"
                        >
                          Tasks
                        </tspan>
                      </text>
                    );
                  }
                }}
              />
            </Pie>
             <ChartLegend
              content={<ChartLegendContent nameKey="status" />}
              className="-translate-y-2 flex-wrap gap-2 [&>*]:basis-1/4 [&>*]:justify-center"
            />
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
