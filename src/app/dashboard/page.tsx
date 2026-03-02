import StatsCards from "@/components/dashboard/stats-cards";
import TaskCompletionChart from "@/components/dashboard/task-completion-chart";
import TaskStatusChart from "@/components/dashboard/task-status-chart";

export default function DashboardPage() {
  return (
    <>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCards />
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <TaskCompletionChart />
        <TaskStatusChart />
      </div>
    </>
  );
}
