'use client';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useTasks } from '@/hooks/use-tasks';
import { CheckCircle, ListTodo, Loader, Hourglass, AlertTriangle } from 'lucide-react';
import { Skeleton } from '../ui/skeleton';

export default function StatsCards() {
  const { tasks, loading } = useTasks();

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => task.status === 'Completed').length;
  const inProgressTasks = tasks.filter((task) => task.status === 'In Progress').length;
  const todoTasks = tasks.filter((task) => task.status === 'To Do').length;

  const stats = [
    { title: 'Total Tasks', value: totalTasks, icon: ListTodo },
    { title: 'Completed', value: completedTasks, icon: CheckCircle },
    { title: 'In Progress', value: inProgressTasks, icon: Hourglass },
    { title: 'To Do', value: todoTasks, icon: AlertTriangle },
  ];

  if (loading) {
    return (
      <>
        {[...Array(4)].map((_, i) => (
          <Card key={i}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <Skeleton className="h-5 w-24" />
              <Skeleton className="h-6 w-6" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-8 w-12" />
            </CardContent>
          </Card>
        ))}
      </>
    )
  }

  return (
    <>
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            <stat.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
          </CardContent>
        </Card>
      ))}
    </>
  );
}
