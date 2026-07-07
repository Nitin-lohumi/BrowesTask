import { useMemo } from "react";
import { motion, Variants } from "framer-motion";
import {
  FaAmazon,
  FaCheckCircle,
  FaDownload,
  FaGithub,
  FaLinkedin,
  FaGlobe,
  FaCalendarAlt,
  FaBriefcase,
} from "react-icons/fa";
import { useTaskStore } from "../../../store/taskStore";
import { useTasks } from "../../../hooks/UseTask";

function CompleteTask() {
  const { tasks } = useTaskStore();
  const { isLoading } = useTasks();

  const completedTasks = useMemo(() => {
    return (tasks || []).filter(
      (task) => task?.status?.toLowerCase() === "completed",
    );
  }, [tasks]);

  const handleExport = (task: any) => {
    if (task.result || task.outputData) {
      const dataStr =
        "data:text/json;charset=utf-8," +
        encodeURIComponent(
          JSON.stringify(task.result || task.outputData, null, 2),
        );
      const downloadAnchorElement = document.createElement("a");
      downloadAnchorElement.setAttribute("href", dataStr);
      downloadAnchorElement.setAttribute(
        "download",
        `automation_result_${task._id}.json`,
      );
      document.body.appendChild(downloadAnchorElement);
      downloadAnchorElement.click();
      downloadAnchorElement.remove();
    }
  };

  const getPlatformIcon = (website: string) => {
    const cleanWeb = website?.toLowerCase() || "";
    if (cleanWeb.includes("amazon"))
      return <FaAmazon className="text-[#FF9900]" />;
    if (cleanWeb.includes("linkedin"))
      return <FaLinkedin className="text-[#0A66C2]" />;
    if (cleanWeb.includes("github"))
      return <FaGithub className="text-[#24292E]" />;
    return <FaGlobe className="text-blue-500" />;
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.06 } },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 25, scale: 0.98 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: "spring", stiffness: 300, damping: 22 },
    },
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-7xl mx-auto space-y-8 px-4 py-6"
    >
      <div className="border-b border-slate-100 pb-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black tracking-tight text-slate-900 bg-linear-to-r from-slate-900 via-blue-900 to-indigo-900 bg-clip-text">
            Completed Tasks
          </h1>
          <p className="mt-1.5 text-slate-500 font-medium">
            Successfully finished automation tasks and generated datasets.
          </p>
        </div>

        {completedTasks.length > 0 && (
          <div className="inline-flex items-center gap-2 rounded-2xl bg-emerald-50 border border-emerald-100 px-4 py-2 text-sm font-bold text-emerald-700 w-fit h-fit shadow-xs">
            🎉 {completedTasks.length} Done
          </div>
        )}
      </div>

      {isLoading ? (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="h-64 w-full animate-pulse rounded-3xl bg-slate-50 border border-slate-200/60"
            />
          ))}
        </div>
      ) : !completedTasks || completedTasks.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-200 bg-slate-50/50 py-24 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white border border-slate-100 text-2xl mb-4 shadow-inner">
            ✨
          </div>
          <h3 className="text-xl font-bold text-slate-800">
            No Completed Automations
          </h3>
          <p className="mt-2 text-sm text-slate-500 max-w-sm px-4">
            When your running web agents complete their pipeline successfully,
            the output records will be instantly compiled here.
          </p>
        </div>
      ) : (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid gap-6 md:grid-cols-2 xl:grid-cols-3"
        >
          {completedTasks.map((task) => (
            <motion.div
              key={task._id}
              variants={cardVariants}
              whileHover={{
                y: -6,
                boxShadow:
                  "0 20px 25px -5px rgb(0 0 0 / 0.03), 0 8px 10px -6px rgb(0 0 0 / 0.03)",
              }}
              className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs flex flex-col justify-between transition-all duration-200 hover:border-slate-300"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-linear-to-r from-emerald-500 to-teal-500" />

              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-50 border border-slate-100 text-xl shadow-xs">
                    {getPlatformIcon(task.website)}
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">
                    <FaCheckCircle className="text-emerald-600" /> Success
                  </span>
                </div>

                <div className="mt-5 space-y-3">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[10px] font-black tracking-widest text-blue-600 bg-blue-50/80 px-2 py-0.5 rounded-sm uppercase border border-blue-100/40">
                      {task.action}
                    </span>
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-slate-100 text-slate-600">
                      100% Done
                    </span>
                  </div>

                  <h2 className="text-lg font-bold text-slate-900 leading-snug line-clamp-2 hover:line-clamp-none transition-all duration-300">
                    {task.prompt}
                  </h2>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 space-y-2.5 text-xs font-semibold text-slate-500">
                  <div className="flex items-center gap-2">
                    <FaBriefcase className="text-slate-400 text-sm shrink-0" />
                    <span className="truncate text-slate-600">
                      {task.website}
                    </span>
                  </div>
                  {task.updatedAt && (
                    <div className="flex items-center gap-2">
                      <FaCalendarAlt className="text-slate-400 text-sm shrink-0" />
                      <span className="text-slate-600">
                        {new Date(task.updatedAt).toLocaleDateString(
                          undefined,
                          { dateStyle: "medium" },
                        )}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-6 pt-2">
                <button
                  onClick={() => handleExport(task)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white py-2.5 text-xs font-bold text-slate-700 shadow-2xs hover:bg-slate-50 hover:border-slate-300 transition-all cursor-pointer"
                >
                  <FaDownload className="text-slate-500" /> Export Result
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}
    </motion.div>
  );
}

export default CompleteTask;
