import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useMutation } from "@tanstack/react-query";
import { FaBolt, FaExclamationCircle, FaSpinner } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import API from "../../../utils/api";
import { useTaskStore } from "../../../store/taskStore";

function NewTask() {
  const navigate = useNavigate();
  const [prompt, setPrompt] = useState("");
  const [website, setWebsite] = useState("amazon");
  const [action, setAction] = useState("search");
  const [errorMsg, setErrorMsg] = useState("");
  const { upsertTask } = useTaskStore();

  const createTaskMutation = useMutation({
    mutationFn: async () => {
      setErrorMsg("");
      const res = await API.post("api/tasks/create", {
        prompt,
        website,
        action,
      });
      return res.data;
    },
    onSuccess: (data) => {
      upsertTask(data.task);
      navigate("/dashboard/RunningTask");
      setPrompt("");
    },
    onError: (error: any) => {
      const message =
        error?.response?.data?.message ||
        "Something went wrong. Please try again.";
      setErrorMsg(message);
    },
  });

  const handleCreateTask = () => {
    if (!prompt.trim()) {
      setErrorMsg("Please enter a prompt to initiate automation.");
      return;
    }
    createTaskMutation.mutate();
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.05 },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="max-w-5xl mx-auto space-y-8 px-4 py-2"
    >
      <motion.div className="space-y-2">
        <h1 className="text-4xl md:text-5xl font-black tracking-tight bg-linear-to-r report-title from-slate-900 via-blue-900 to-indigo-900 bg-clip-text text-transparent">
          New Automation Task
        </h1>
        <p className="text-lg text-slate-500 font-medium">
          Deploy premium browser agents using simple conversational natural
          language.
        </p>
      </motion.div>

      <AnimatePresence mode="wait">
        {errorMsg && (
          <motion.div
            initial={{ opacity: 0, height: 0, scale: 0.95 }}
            animate={{ opacity: 1, height: "auto", scale: 1 }}
            exit={{ opacity: 0, height: 0, scale: 0.95 }}
            className="flex items-center gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-semibold text-red-700 shadow-sm"
          >
            <FaExclamationCircle className="text-lg shrink-0" />
            <span className="flex-1">{errorMsg}</span>
            <button
              onClick={() => setErrorMsg("")}
              className="ml-auto text-red-400 hover:text-red-600 transition-colors cursor-pointer text-xs uppercase"
            >
              Dismiss
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white/80 p-6 md:p-8 shadow-xl shadow-slate-100 backdrop-blur-md">
        <div className="absolute top-0 left-0 right-0 h-1 bg-linear-to-r from-blue-500 via-indigo-500 to-purple-600" />

        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-bold tracking-wide text-slate-700 uppercase">
              Your Prompt Instructions
            </label>
            <div className="relative group">
              <textarea
                rows={3}
                value={prompt}
                onChange={(e) => {
                  setPrompt(e.target.value);
                  if (errorMsg) setErrorMsg(""); 
                }}
                placeholder="Example: Search wireless headphones on Amazon under ₹3000 and collect top 20 products..."
                className="w-full resize-none rounded-2xl border border-slate-200 bg-slate-50/50 p-5 text-slate-800 placeholder-slate-400 outline-none transition-all duration-300 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 font-medium leading-relaxed shadow-inner"
              />
              <div className="absolute bottom-4 right-4 text-xs text-slate-400 pointer-events-none group-focus-within:text-blue-500 font-mono">
                {prompt.length} chars
              </div>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold tracking-wide text-slate-700 uppercase">
                Target Platform
              </label>
              <select
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                className="rounded-2xl border border-slate-200 bg-slate-50/50 p-4 font-semibold text-slate-700 outline-none transition-all cursor-pointer focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
              >
                <option value="amazon">📦 Amazon</option>
                <option value="linkedin">💼 LinkedIn</option>
                <option value="google">🔍 Google Search</option>
                <option value="github">🐙 GitHub</option>
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold tracking-wide text-slate-700 uppercase">
                Agent Action Type
              </label>
              <select
                value={action}
                onChange={(e) => setAction(e.target.value)}
                className="rounded-2xl border border-slate-200 bg-slate-50/50 p-4 font-semibold text-slate-700 outline-none transition-all cursor-pointer focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
              >
                <option value="search">⚡ Smart Search</option>
                <option value="collect">📊 Collect Deep Data</option>
                <option value="scrape">📥 Bulk Scrape Results</option>
              </select>
            </div>
          </div>

          <motion.button
            onClick={handleCreateTask}
            disabled={createTaskMutation.isPending}
            whileHover={{ scale: createTaskMutation.isPending ? 1 : 1.015 }}
            whileTap={{ scale: createTaskMutation.isPending ? 1 : 0.98 }}
            className="relative mt-4 flex w-full items-center justify-center gap-3 overflow-hidden rounded-2xl bg-linear-to-r from-blue-600 to-indigo-600 py-4.5 font-bold text-white shadow-lg shadow-blue-500/20 transition-all cursor-pointer disabled:cursor-not-allowed disabled:from-slate-400 disabled:to-slate-500 disabled:shadow-none"
          >
            {createTaskMutation.isPending ? (
              <>
                <FaSpinner className="animate-spin text-xl" />
                <span className="tracking-wide">
                  Spawning Intelligence Agent...
                </span>
              </>
            ) : (
              <>
                <FaBolt className="text-amber-300 dynamic-flash" />
                <span className="tracking-wide">Launch Automation</span>
              </>
            )}
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default NewTask;
