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
  const { tasks, upsertTask } = useTaskStore();
  console.log(tasks);
  const tasksStats = useMemo(
    () =>
      tasks.reduce(
        (acc, curr) => {
          if (curr.status.toLowerCase() === "completed") {
            acc.completed++;
          } else if (curr.status.toLowerCase() === "running") {
            acc.running++;
          } else if (curr.status.toLowerCase() === "failed") {
            acc.failed++;
          }
          acc.total++;
          return acc;
        },
        {
          completed: 0,
          running: 0,
          failed: 0,
          total: 0,
        },
      ),

    [tasks, upsertTask],
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-slate-900">
          WelCome{" "}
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
        <>wait...</>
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
