import { motion } from "framer-motion";
import { FaChrome, FaClock } from "react-icons/fa";

function DashboardRunning() {
  const tasks = [
    {
      title: "Amazon Product Search",
      prompt: "Wireless headphones under ₹3000",
      progress: "68%",
    },
    {
      title: "LinkedIn Job Search",
      prompt: "Remote MERN jobs",
      progress: "42%",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.25 }}
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <h2 className="text-2xl font-black text-slate-900">Running Tasks</h2>

      <div className="mt-6 space-y-4">
        {tasks.map((task, index) => (
          <motion.div
            key={task.title}
            whileHover={{ x: 5 }}
            className="rounded-2xl border border-slate-200 bg-slate-50 p-5"
          >
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-xl text-blue-600">
                <FaChrome />
              </div>

              <div className="flex-1">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-bold text-slate-900">{task.title}</h3>
                  <span className="flex items-center gap-2 rounded-full bg-yellow-100 px-3 py-1 text-xs font-bold text-yellow-700">
                    <FaClock />
                    Running
                  </span>
                </div>

                <p className="mt-1 text-sm text-slate-500">{task.prompt}</p>

                <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-200">
                  <motion.div
                    initial={{ width: "0%" }}
                    animate={{ width: task.progress }}
                    transition={{ duration: 1.2, delay: index * 0.15 }}
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 to-violet-500"
                  />
                </div>

                <p className="mt-2 text-right text-sm font-semibold text-slate-500">
                  {task.progress}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

export default DashboardRunning;
