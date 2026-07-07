import { motion } from "framer-motion";
import { FaBolt } from "react-icons/fa";

function DashboardTaskForm() {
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
        <textarea
          rows={5}
          placeholder="Example: Search wireless headphones on Amazon under ₹3000 and collect top products..."
          className="w-full resize-none rounded-2xl border border-slate-200 bg-slate-50 p-4 outline-none transition focus:border-blue-500 focus:bg-white"
        />

        <div className="grid gap-4 md:grid-cols-2">
          <select className="rounded-2xl border border-slate-200 bg-slate-50 p-4 outline-none focus:border-blue-500">
            <option>Amazon</option>
            <option>LinkedIn</option>
            <option>GitHub</option>
            <option>Google</option>
          </select>

          <select className="rounded-2xl border border-slate-200 bg-slate-50 p-4 outline-none focus:border-blue-500">
            <option>Search</option>
            <option>Collect Data</option>
            <option>Scrape Results</option>
          </select>
        </div>

        <motion.button
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.96 }}
          className="flex w-full items-center justify-center gap-3 rounded-2xl bg-blue-600 px-6 py-4 font-bold text-white shadow-lg shadow-blue-600/25 hover:bg-blue-700"
        >
          <FaBolt />
          Create Task
        </motion.button>
      </div>
    </motion.div>
  );
}

export default DashboardTaskForm;