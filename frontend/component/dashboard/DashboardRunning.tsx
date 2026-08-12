import { useMemo } from "react";
import { motion } from "framer-motion";
import { FaChrome, FaClock, FaServer } from "react-icons/fa";
import { useTaskStore } from "../../store/taskStore";
import { useNavigate } from "react-router-dom";

function DashboardRunning() {
  const { tasks } = useTaskStore();
  const navigate = useNavigate();

  const activeTasks = useMemo(() => {
    return (tasks || [])
      .filter((t) => t.status === "running" || t.status === "queued")
      .slice(0, 3);
  }, [tasks]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.25 }}
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-black text-slate-900">Running Tasks</h2>
        {activeTasks.length > 0 && (
          <button
            onClick={() => navigate("/dashboard/RunningTask")}
            className="text-xs font-bold text-blue-600 hover:underline cursor-pointer"
          >
            View All
          </button>
        )}
      </div>

      <div className="mt-6 space-y-4">
        {activeTasks.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-xl text-slate-400 mb-3">
              <FaServer />
            </div>
            <p className="text-sm font-semibold text-slate-500">
              No active automations
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Create a new task to get started
            </p>
          </div>
        ) : (
          activeTasks.map((task, index) => (
            <motion.div
              key={task._id}
              whileHover={{ x: 5 }}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-5"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-xl text-blue-600">
                  <FaChrome
                    className={task.status === "running" ? "animate-spin" : ""}
                    style={{ animationDuration: "6s" }}
                  />
                </div>

                <div className="flex-1">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-bold text-slate-900 truncate text-sm">
                      {task.prompt}
                    </h3>
                    <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-yellow-100 px-3 py-1 text-xs font-bold text-yellow-700">
                      <FaClock className="text-[10px]" />
                      {task.status === "queued" ? "Queued" : "Running"}
                    </span>
                  </div>

                  <p className="mt-1 text-xs text-slate-500 capitalize">
                    {task.website} • {task.action}
                  </p>

                  <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-slate-200">
                    <motion.div
                      initial={{ width: "0%" }}
                      animate={{ width: `${task.progress || 0}%` }}
                      transition={{ duration: 1.2, delay: index * 0.15 }}
                      className="h-full rounded-full bg-gradient-to-r from-blue-500 to-violet-500"
                    />
                  </div>

                  <p className="mt-1.5 text-right text-xs font-semibold text-slate-500">
                    {task.progress || 0}%
                  </p>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </motion.div>
  );
}

export default DashboardRunning;
