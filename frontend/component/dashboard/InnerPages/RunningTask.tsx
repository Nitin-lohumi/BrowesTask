import { useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaChrome,
  FaClock,
  FaTerminal,
  FaLayerGroup,
  FaServer,
} from "react-icons/fa";
import { useTaskStore } from "../../../store/taskStore";
import { Variants } from "framer-motion";
function RunningTask() {
  const { tasks } = useTaskStore();
  const activeTasks = useMemo(() => {
    return (tasks || [])
      .filter((task) => task.status === "running" || task.status === "pending")
      .sort((a, b) => {
        const aLogsCount = a.logs?.length || 0;
        const bLogsCount = b.logs?.length || 0;

        if (bLogsCount !== aLogsCount) {
          return bLogsCount - aLogsCount;
        }
        return b.progress - a.progress;
      });
  }, [tasks]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 30, scale: 0.98 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: "spring", stiffness: 350, damping: 30 },
    },
    exit: { opacity: 0, scale: 0.95, y: -20, transition: { duration: 0.2 } },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="max-w-5xl mx-auto space-y-8 px-4 py-6"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <h1 className="text-4xl font-black tracking-tight text-slate-900 bg-linear-to-r from-slate-900 via-blue-900 to-indigo-900 bg-clip-text">
            Active Automations
          </h1>
        </div>

        {activeTasks.length > 0 && (
          <div className="flex items-center gap-2 rounded-2xl bg-blue-50/80 border border-blue-100 px-4 py-2 text-sm font-bold text-blue-700 w-fit backdrop-blur-xs">
            <FaLayerGroup className="animate-pulse" /> {activeTasks.length} Live
            Agents
          </div>
        )}
      </div>

      <div className="grid gap-6">
        <AnimatePresence mode="popLayout">
          {!activeTasks.length ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center py-16 px-4 text-center"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-2xl text-slate-400 mb-4 shadow-inner">
                <FaServer />
              </div>
              <h3 className="text-2xl font-bold text-slate-800">
                All Agents Are Resting
              </h3>
              <p className="mt-2 text-sm text-slate-500 max-w-sm">
                No automation engines are running right now. Fire up a new
                prompt to deploy an execution agent.
              </p>
            </motion.div>
          ) : (
            activeTasks.map((task, i) => {
              const latestLog =
                task.logs && task.logs.length > 0
                  ? task.logs[task.logs.length - 1].message
                  : "Initializing automation pipeline...";

              return (
                <motion.div
                  key={task._id}
                  variants={cardVariants}
                  layout
                  whileHover={{
                    y: -4,
                    boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.05)",
                  }}
                  className={`relative overflow-hidden rounded-3xl border bg-white p-6 md:p-8 shadow-md transition-shadow duration-300 ${
                    i === 0
                      ? "border-blue-200 ring-2 ring-blue-500/5 shadow-blue-500/5"
                      : "border-slate-200/80"
                  }`}
                >
                  {i === 0 && (
                    <div className="absolute top-0 left-0 right-0 h-0.75 bg-linear-to-r from-blue-500 to-indigo-600 animate-pulse" />
                  )}

                  <div className="flex flex-col gap-6 md:flex-row md:items-start">
                    <div
                      className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-2xl shadow-inner ${
                        i === 0
                          ? "bg-blue-600 text-white"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      <FaChrome
                        className={i === 0 ? "animate-spin" : ""}
                        style={{ animationDuration: "6s" }}
                      />
                    </div>

                    <div className="flex-1 space-y-4">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <span className="text-xs font-black tracking-wider text-blue-600 uppercase bg-blue-50 px-2.5 py-1 rounded-md border border-blue-100">
                            {task.website} • {task.action}
                          </span>
                          <h2 className="mt-2 text-xl font-bold text-slate-900 leading-tight">
                            {task.prompt}
                          </h2>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="flex items-center gap-1.5 rounded-full bg-amber-50 border border-amber-200 px-3 py-1 text-xs font-bold text-amber-700 shadow-xs">
                            <FaClock
                              className="animate-spin text-[10px]"
                              style={{ animationDuration: "3s" }}
                            />{" "}
                            {task.status.toUpperCase()}
                          </span>
                        </div>
                      </div>

                      {task.currentStep && (
                        <div className="text-sm font-semibold text-slate-600 flex items-center gap-1.5 bg-slate-50 w-fit px-3 py-1 rounded-xl border border-slate-100">
                          <span className="h-2 w-2 rounded-full bg-emerald-500 inline-block animate-ping" />
                          <span className="text-slate-400 font-medium">
                            Stage:
                          </span>{" "}
                          {task.currentStep}
                        </div>
                      )}

                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs font-bold text-slate-400">
                          <span>AGENT PIPELINE COMPUTATION</span>
                          <span className="text-blue-600 font-mono text-sm">
                            {task.progress || 0}%
                          </span>
                        </div>
                        <div className="h-3 overflow-hidden rounded-full bg-slate-100 border border-slate-200/40 p-0.5">
                          <motion.div
                            initial={{ width: "0%" }}
                            animate={{ width: `${task.progress || 0}%` }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="h-full rounded-full bg-linear-to-r from-blue-500 via-indigo-500 to-purple-500 shadow-xs shadow-blue-500/50"
                          />
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5 rounded-2xl bg-slate-900 p-3.5 font-mono text-xs text-slate-300 border border-slate-800 shadow-inner">
                        <FaTerminal className="text-indigo-400 shrink-0 text-sm animate-pulse" />
                        <span className="truncate text-slate-400">
                          <strong className="text-slate-200 font-bold">
                            Log:
                          </strong>{" "}
                          {latestLog}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export default RunningTask;
