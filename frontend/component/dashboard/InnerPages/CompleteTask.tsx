import { useMemo, useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import {
  FaAmazon,
  FaCheckCircle,
  FaDownload,
  FaGithub,
  FaLinkedin,
  FaGlobe,
  FaCalendarAlt,
  FaExternalLinkAlt,
  FaStar,
  FaRupeeSign,
  FaSearch,
  FaChevronDown,
  FaChevronUp,
  FaGoogle,
} from "react-icons/fa";
import { useTaskStore } from "../../../store/taskStore";
import { useTasks } from "../../../hooks/UseTask";
import { Task } from "../../../store/taskStore";

// ---------- helpers ----------
const getPlatformIcon = (website: string) => {
  const w = website?.toLowerCase() || "";
  if (w === "amazon") return <FaAmazon className="text-[#FF9900]" />;
  if (w === "linkedin") return <FaLinkedin className="text-[#0A66C2]" />;
  if (w === "github") return <FaGithub className="text-[#24292E]" />;
  if (w === "google") return <FaGoogle className="text-[#4285F4]" />;
  return <FaGlobe className="text-blue-500" />;
};

const platformGradient: Record<string, string> = {
  amazon: "from-orange-400 to-amber-500",
  google: "from-blue-400 via-green-400 to-red-400",
  linkedin: "from-blue-600 to-cyan-500",
  github: "from-slate-600 to-slate-800",
};

// ---------- Amazon result card ----------
function AmazonProductCard({ item, index }: { item: any; index: number }) {
  return (
    <motion.a
      href={item.productUrl}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04, type: "spring", stiffness: 280, damping: 24 }}
      whileHover={{ y: -5, boxShadow: "0 16px 32px -8px rgba(251,146,60,0.2)" }}
      className="group flex flex-col rounded-2xl border border-slate-200/80 bg-white overflow-hidden shadow-xs hover:border-orange-200 transition-all duration-200 cursor-pointer"
    >
      {/* image */}
      <div className="relative bg-slate-50 flex items-center justify-center h-44 overflow-hidden border-b border-slate-100">
        {item.image ? (
          <img
            src={item.image}
            alt={item.title}
            className="h-full w-full object-contain p-3 group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <FaAmazon className="text-5xl text-slate-200" />
        )}
        <span className="absolute top-2 right-2 flex h-6 w-6 items-center justify-center rounded-full bg-white border border-slate-200 text-[10px] font-black text-slate-500 shadow-xs">
          {index + 1}
        </span>
      </div>

      {/* info */}
      <div className="flex flex-col flex-1 p-4 gap-2">
        <p className="text-sm font-bold text-slate-800 line-clamp-2 leading-snug">
          {item.title}
        </p>

        <div className="flex items-center justify-between mt-auto pt-3 border-t border-slate-100">
          <div className="flex items-center gap-0.5 text-orange-500 font-black text-base">
            {item.price > 0 ? (
              <>
                <FaRupeeSign className="text-xs mt-0.5" />
                {item.price.toLocaleString("en-IN")}
              </>
            ) : (
              <span className="text-slate-400 text-xs font-semibold">No price</span>
            )}
          </div>

          {item.rating && (
            <span className="flex items-center gap-1 text-xs font-bold text-amber-600 bg-amber-50 border border-amber-100 px-2 py-0.5 rounded-full">
              <FaStar className="text-[9px]" />
              {item.rating.split(" ")[0]}
            </span>
          )}
        </div>
      </div>
    </motion.a>
  );
}

// ---------- Google result row ----------
function GoogleResultRow({ item, index }: { item: any; index: number }) {
  return (
    <motion.a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05, type: "spring", stiffness: 280, damping: 24 }}
      whileHover={{ x: 6, backgroundColor: "rgba(239,246,255,0.8)" }}
      className="group flex items-start gap-4 rounded-2xl border border-slate-200/70 bg-white p-4 hover:border-blue-200 transition-all duration-200 cursor-pointer"
    >
      {/* position badge */}
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-blue-50 border border-blue-100 text-sm font-black text-blue-600">
        {item.position}
      </span>

      <div className="flex-1 min-w-0">
        {/* display url */}
        <p className="text-xs font-semibold text-emerald-600 truncate mb-0.5">
          {item.displayUrl}
        </p>
        {/* title */}
        <h3 className="text-sm font-bold text-blue-700 group-hover:underline line-clamp-1 leading-snug">
          {item.title}
        </h3>
        {/* description */}
        {item.description && (
          <p className="mt-1 text-xs text-slate-500 line-clamp-2 leading-relaxed">
            {item.description}
          </p>
        )}
      </div>

      <FaExternalLinkAlt className="shrink-0 text-slate-300 group-hover:text-blue-400 transition-colors text-xs mt-1" />
    </motion.a>
  );
}

// ---------- Expanded result panel ----------
function ResultPanel({ task }: { task: Task }) {
  const results: any[] = Array.isArray(task.result) ? task.result : [];
  const website = task.website?.toLowerCase();

  if (results.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-8 text-center">
        <div className="text-2xl mb-2">📭</div>
        <p className="text-sm text-slate-500 font-semibold">No results captured</p>
      </div>
    );
  }

  if (website === "amazon") {
    return (
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 p-4">
        {results.map((item, i) => (
          <AmazonProductCard key={i} item={item} index={i} />
        ))}
      </div>
    );
  }

  if (website === "google") {
    return (
      <div className="space-y-2 p-4">
        {results.map((item, i) => (
          <GoogleResultRow key={i} item={item} index={i} />
        ))}
      </div>
    );
  }

  // Generic fallback: pretty JSON
  return (
    <div className="p-4">
      <pre className="rounded-2xl bg-slate-950 text-emerald-400 text-xs font-mono p-4 overflow-auto max-h-96 custom-scrollbar">
        {JSON.stringify(results, null, 2)}
      </pre>
    </div>
  );
}

// ---------- Task card ----------
function TaskCard({ task }: { task: Task }) {
  const [expanded, setExpanded] = useState(false);
  const results: any[] = Array.isArray(task.result) ? task.result : [];
  const website = task.website?.toLowerCase() || "";
  const gradient = platformGradient[website] || "from-blue-500 to-indigo-600";

  const handleExport = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!results.length) return;
    const dataStr =
      "data:text/json;charset=utf-8," +
      encodeURIComponent(JSON.stringify(results, null, 2));
    const a = document.createElement("a");
    a.setAttribute("href", dataStr);
    a.setAttribute("download", `${website}_result_${task._id}.json`);
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 24, scale: 0.97 },
    visible: {
      opacity: 1, y: 0, scale: 1,
      transition: { type: "spring", stiffness: 280, damping: 22 },
    },
  };

  return (
    <motion.div
      variants={cardVariants}
      layout
      className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xs hover:shadow-md hover:border-slate-300 transition-all duration-200"
    >
      {/* top accent bar */}
      <div className={`h-1 bg-gradient-to-r ${gradient}`} />

      {/* card header */}
      <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <motion.div
            whileHover={{ scale: 1.1, rotate: 5 }}
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-slate-50 border border-slate-100 text-xl shadow-xs"
          >
            {getPlatformIcon(task.website)}
          </motion.div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="text-[10px] font-black tracking-widest text-blue-600 bg-blue-50 border border-blue-100/60 px-2 py-0.5 rounded-md uppercase">
                {task.action}
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-full">
                <FaCheckCircle className="text-[8px]" /> Completed
              </span>
              {results.length > 0 && (
                <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                  {results.length} results
                </span>
              )}
            </div>
            <h2 className="text-sm font-bold text-slate-800 truncate max-w-xs">
              {task.prompt}
            </h2>
            {task.updatedAt && (
              <p className="flex items-center gap-1.5 mt-1 text-xs text-slate-400 font-medium">
                <FaCalendarAlt className="text-[10px]" />
                {new Date(task.updatedAt).toLocaleDateString(undefined, {
                  dateStyle: "medium",
                })}
              </p>
            )}
          </div>
        </div>

        {/* actions */}
        <div className="flex items-center gap-2 shrink-0">
          {results.length > 0 && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleExport}
              className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50 hover:border-slate-300 transition-all cursor-pointer shadow-xs"
            >
              <FaDownload className="text-slate-400" /> Export
            </motion.button>
          )}

          {results.length > 0 && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setExpanded((p) => !p)}
              className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-all cursor-pointer shadow-xs ${
                expanded
                  ? "bg-blue-600 text-white border border-blue-600"
                  : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
              }`}
            >
              {expanded ? (
                <>
                  <FaChevronUp className="text-[10px]" /> Hide
                </>
              ) : (
                <>
                  <FaSearch className="text-[10px]" /> View Results
                </>
              )}
            </motion.button>
          )}
        </div>
      </div>

      {/* expandable results */}
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            key="results"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="border-t border-slate-100 overflow-hidden"
          >
            <ResultPanel task={task} />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ---------- Main page ----------
function CompleteTask() {
  const { tasks } = useTaskStore();
  const { isLoading } = useTasks();

  const completedTasks = useMemo(() =>
    (tasks || [])
      .filter((t) => t?.status?.toLowerCase() === "completed")
      .sort((a, b) => new Date(b.updatedAt || 0).getTime() - new Date(a.updatedAt || 0).getTime()),
    [tasks],
  );

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.07 } },
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-5xl mx-auto space-y-6 px-4 py-6"
    >
      {/* header */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 280, damping: 24 }}
        className="border-b border-slate-100 pb-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-4xl font-black tracking-tight bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 bg-clip-text text-transparent">
            Completed Tasks
          </h1>
          <p className="mt-1.5 text-slate-500 font-medium">
            Browse results from your finished automation runs.
          </p>
        </div>
        {completedTasks.length > 0 && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="inline-flex items-center gap-2 rounded-2xl bg-emerald-50 border border-emerald-100 px-4 py-2 text-sm font-bold text-emerald-700 w-fit h-fit shadow-xs"
          >
            🎉 {completedTasks.length} Done
          </motion.div>
        )}
      </motion.div>

      {/* body */}
      {isLoading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="h-24 w-full animate-pulse rounded-3xl bg-slate-100 border border-slate-200/40"
            />
          ))}
        </div>
      ) : completedTasks.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-200 bg-slate-50/50 py-24 text-center"
        >
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white border border-slate-100 text-2xl mb-4 shadow-inner">
            ✨
          </div>
          <h3 className="text-xl font-bold text-slate-800">No Completed Automations</h3>
          <p className="mt-2 text-sm text-slate-500 max-w-sm px-4">
            When your web agents finish their pipeline, results will appear here.
          </p>
        </motion.div>
      ) : (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-4"
        >
          {completedTasks.map((task) => (
            <TaskCard key={task._id} task={task} />
          ))}
        </motion.div>
      )}
    </motion.div>
  );
}

export default CompleteTask;
