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
} from '@/components/ui/chart';
import { useTasks } from '@/hooks/use-tasks';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import { subDays, format, fromUnixTime } from 'date-fns';
import { Skeleton } from '../ui/skeleton';

export default function TaskCompletionChart() {
  const { tasks, loading } = useTasks();

  const chartData = [...Array(7)].map((_, i) => {
    const date = subDays(new Date(), 6 - i);
    return {
      date: format(date, 'MMM d'),
      completed: 0,
    };
  });

  tasks.forEach((task) => {
    if (task.status === 'Completed' && task.updatedAt) {
      const completionDate = fromUnixTime(task.updatedAt);
      const dateStr = format(completionDate, 'MMM d');
      const dayData = chartData.find((d) => d.date === dateStr);
      if (dayData) {
        dayData.completed += 1;
      }
    }
  });

  const chartConfig = {
    completed: {
      label: 'Completed',
      color: 'hsl(var(--primary))',
    },
  };

  if (loading) {
     return (
        <Card className="lg:col-span-4">
            <CardHeader>
                <Skeleton className="h-6 w-48" />
                <Skeleton className="h-4 w-64 mt-1" />
            </CardHeader>
            <CardContent>
                <Skeleton className="w-full h-[300px]" />
            </CardContent>
        </Card>
     )
  }

  return (
    <Card className="lg:col-span-4">
      <CardHeader>
        <CardTitle>Task Completion Trend</CardTitle>
        <CardDescription>Last 7 days</CardDescription>
      </CardHeader>
      <CardContent className="pl-2">
        <ChartContainer config={chartConfig} className="w-full h-[300px]">
          <BarChart data={chartData} accessibilityLayer>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.slice(0, 6)}
            />
            <YAxis allowDecimals={false} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar dataKey="completed" fill="var(--color-completed)" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
