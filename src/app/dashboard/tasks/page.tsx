import TasksTable from "@/components/dashboard/tasks-table";
import TaskActions from "@/components/dashboard/task-actions";

export default function TasksPage() {
  return (
    <div className="flex flex-col gap-4">
        <TaskActions />
        <TasksTable />
    </div>
  );
}
