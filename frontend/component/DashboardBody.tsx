import DashboardStats from "./dashboard/DashboardStats";
import DashboardTaskForm from "./dashboard/DashboardTaskForm";
import DashboardRunning from "./dashboard/DashboardRunning";
import DashboardHistory from "./dashboard/DashboardHistory";
import { useAuthStore } from "../store/authStore";
import { motion } from "framer-motion";
import { useTaskStore } from "../store/taskStore";
import { useMemo } from "react";
import { useTasks } from "../hooks/UseTask";

function DashboardBody() {
  const { isLoading } = useTasks();
  const { user } = useAuthStore();
  const { tasks } = useTaskStore();

  const tasksStats = useMemo(
    () =>
      tasks.reduce(
        (acc, curr) => {
          const status = curr.status.toLowerCase();
          if (status === "completed") acc.completed++;
          else if (status === "running") acc.Running++;
          else if (status === "failed") acc.failed++;
          acc.total++;
          return acc;
        },
        { completed: 0, Running: 0, failed: 0, total: 0 },
      ),
    [tasks],
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-slate-900">
          Welcome{" "}
          <motion.span
            initial={{ opacity: 0.4, x: -100, width: "10%" }}
            animate={{ opacity: 1, x: 0, width: "100%" }}
            transition={{ duration: 1, ease: "easeIn" }}
            className="text-blue-500 text-3xl"
          >
            {user?.name} 👋
          </motion.span>
        </h1>
        <p className="mt-2 text-slate-500">
          Create, monitor and manage your browser automation tasks.
        </p>
      </div>

      {isLoading ? (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {[1, 2, 3, 4].map((n) => (
            <div
              key={n}
              className="h-28 w-full animate-pulse rounded-3xl bg-slate-100 border border-slate-200/40"
            />
          ))}
        </div>
      ) : (
        <>
          <DashboardStats state={tasksStats} />

          <div className="grid gap-6 xl:grid-cols-[1.2fr_.8fr]">
            <DashboardTaskForm />
            <DashboardRunning />
          </div>

          <DashboardHistory />
        </>
      )}
    </div>
  );
}

export default DashboardBody;
