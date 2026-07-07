import { motion } from "framer-motion";
import { FaAmazon, FaCheckCircle, FaGithub, FaLinkedin } from "react-icons/fa";

function DashboardHistory() {
  const history = [
    {
      icon: <FaAmazon />,
      title: "Amazon Search",
      prompt: "iPhone 17 prices",
      status: "Completed",
      time: "2 min ago",
    },
    {
      icon: <FaLinkedin />,
      title: "LinkedIn Jobs",
      prompt: "MERN remote jobs",
      status: "Completed",
      time: "12 min ago",
    },
    {
      icon: <FaGithub />,
      title: "GitHub Repos",
      prompt: "Trending Node.js repos",
      status: "Completed",
      time: "1 hour ago",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.35 }}
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <h2 className="text-2xl font-black text-slate-900">Recent History</h2>

      <div className="mt-6 space-y-4">
        {history.map((item) => (
          <motion.div
            key={item.title}
            whileHover={{ x: 5 }}
            className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-xl text-blue-600">
              {item.icon}
            </div>

            <div className="flex-1">
              <h3 className="font-bold text-slate-900">{item.title}</h3>
              <p className="text-sm text-slate-500">{item.prompt}</p>
            </div>

            <div className="text-right">
              <p className="flex items-center gap-2 text-sm font-bold text-green-600">
                <FaCheckCircle />
                {item.status}
              </p>
              <p className="mt-1 text-xs text-slate-400">{item.time}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

export default DashboardHistory;
