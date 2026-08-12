import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaBolt, FaExclamationCircle, FaSpinner } from "react-icons/fa";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import API from "../../utils/api";
import { useTaskStore } from "../../store/taskStore";

const WEBSITES = ["amazon", "linkedin", "github", "google"] as const;
const ACTIONS = ["search", "scrape", "collect"] as const;

function DashboardTaskForm() {
  const navigate = useNavigate();
  const { upsertTask } = useTaskStore();
  const [prompt, setPrompt] = useState("");
  const [website, setWebsite] = useState<string>("amazon");
  const [action, setAction] = useState<string>("search");
  const [errorMsg, setErrorMsg] = useState("");

  const createTaskMutation = useMutation({
    mutationFn: async () => {
      setErrorMsg("");
      const res = await API.post("api/tasks/create", { prompt, website, action });
      return res.data;
    },
    onSuccess: (data) => {
      upsertTask(data.task);
      setPrompt("");
      navigate("/dashboard/RunningTask");
    },
    onError: (error: any) => {
      const message =
        error?.response?.data?.message || "Something went wrong. Please try again.";
      setErrorMsg(message);
    },
  });

  const handleSubmit = () => {
    if (!prompt.trim()) {
      setErrorMsg("Please enter a prompt to initiate automation.");
      return;
    }
    createTaskMutation.mutate();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15 }}
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <h2 className="text-2xl font-black text-slate-900">New Browser Task</h2>
      <p className="mt-1 text-slate-500">Write a prompt and start automation.</p>

      <div className="mt-6 space-y-5">
        <AnimatePresence mode="wait">
          {errorMsg && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="flex items-center gap-3 rounded-2xl border border-red-200 bg-red-50 p-3.5 text-sm font-semibold text-red-700"
            >
              <FaExclamationCircle className="shrink-0" />
              <span className="flex-1">{errorMsg}</span>
              <button
                onClick={() => setErrorMsg("")}
                className="text-red-400 hover:text-red-600 text-xs uppercase cursor-pointer"
              >
                Dismiss
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <textarea
          rows={5}
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Example: Search wireless headphones on Amazon under ₹3000 and collect top products..."
          className="w-full resize-none rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white"
        />

        <div className="grid gap-4 md:grid-cols-2">
          <select
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm font-semibold outline-none focus:border-blue-500 cursor-pointer capitalize"
          >
            {WEBSITES.map((w) => (
              <option key={w} value={w}>
                {w.charAt(0).toUpperCase() + w.slice(1)}
              </option>
            ))}
          </select>

          <select
            value={action}
            onChange={(e) => setAction(e.target.value)}
            className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm font-semibold outline-none focus:border-blue-500 cursor-pointer capitalize"
          >
            {ACTIONS.map((a) => (
              <option key={a} value={a}>
                {a.charAt(0).toUpperCase() + a.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <motion.button
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.96 }}
          onClick={handleSubmit}
          disabled={createTaskMutation.isPending}
          className="flex w-full items-center justify-center gap-3 rounded-2xl bg-blue-600 px-6 py-4 font-bold text-white shadow-lg shadow-blue-600/25 hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer transition-colors"
        >
          {createTaskMutation.isPending ? (
            <>
              <FaSpinner className="animate-spin" />
              Creating Task...
            </>
          ) : (
            <>
              <FaBolt />
              Create Task
            </>
          )}
        </motion.button>
      </div>
    </motion.div>
  );
}

export default DashboardTaskForm;
