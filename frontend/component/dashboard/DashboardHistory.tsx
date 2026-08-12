import { useMemo } from "react";
import { motion } from "framer-motion";
import {
  FaAmazon,
  FaCheckCircle,
  FaGithub,
  FaLinkedin,
  FaTimesCircle,
  FaClock,
  FaGlobe,
} from "react-icons/fa";
import { useTaskStore } from "../../store/taskStore";
import { useNavigate } from "react-router-dom";

function DashboardHistory() {
  const { tasks } = useTaskStore();
  const navigate = useNavigate();

  const recentTasks = useMemo(() => {
    return [...(tasks || [])]
      .sort((a, b) => {
        const aTime = new Date(a.updatedAt || a.CreatedAt || 0).getTime();
        const bTime = new Date(b.updatedAt || b.CreatedAt || 0).getTime();
        return bTime - aTime;
      })
      .slice(0, 4);
  }, [tasks]);

  const getPlatformIcon = (website: string) => {
    const w = website?.toLowerCase() || "";
    if (w.includes("amazon")) return <FaAmazon className="text-[#FF9900]" />;
    if (w.includes("linkedin")) return <FaLinkedin className="text-[#0A66C2]" />;
    if (w.includes("github")) return <FaGithub className="text-[#24292E]" />;
    return <FaGlobe className="text-blue-500" />;
  };

  const getStatusIcon = (status: string) => {
    switch (status?.toLowerCase()) {
      case "completed":
        return <FaCheckCircle className="text-emerald-500" />;
      case "failed":
        return <FaTimesCircle className="text-rose-500" />;
      default:
        return (
          <FaClock
            className="text-amber-500 animate-spin"
            style={{ animationDuration: "3s" }}
          />
        );
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status?.toLowerCase()) {
      case "completed":
        return <span className="text-emerald-600">Completed</span>;
      case "failed":
        return <span className="text-rose-600">Failed</span>;
      case "running":
        return <span className="text-amber-600">Running</span>;
      default:
        return <span className="text-slate-500">Queued</span>;
    }
  };

  const timeAgo = (date: Date | string | undefined) => {
    if (!date) return "";
    const seconds = Math.floor((Date.now() - new Date(date).getTime()) / 1000);
    if (seconds < 60) return `${seconds}s ago`;
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return `${Math.floor(seconds / 86400)}d ago`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.35 }}
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-black text-slate-900">Recent History</h2>
        {recentTasks.length > 0 && (
          <button
            onClick={() => navigate("/dashboard/History")}
            className="text-xs font-bold text-blue-600 hover:underline cursor-pointer"
          >
            View All
          </button>
        )}
      </div>

      <div className="mt-6 space-y-3">
        {recentTasks.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <div className="text-3xl mb-3">📋</div>
            <p className="text-sm font-semibold text-slate-500">
              No task history yet
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Your completed tasks will appear here
            </p>
          </div>
        ) : (
          recentTasks.map((task) => (
            <motion.div
              key={task._id}
              whileHover={{ x: 5 }}
              className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white border border-slate-100 text-lg shadow-xs">
                {getPlatformIcon(task.website)}
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-slate-900 truncate">
                  {task.prompt}
                </p>
                <p className="mt-0.5 text-xs text-slate-400 capitalize">
                  {task.website} • {task.action}
                </p>
              </div>

              <div className="text-right shrink-0">
                <p className="flex items-center justify-end gap-1.5 text-xs font-bold">
                  {getStatusIcon(task.status)}
                  {getStatusLabel(task.status)}
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  {timeAgo(task.updatedAt)}
                </p>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </motion.div>
  );
}

export default DashboardHistory;
