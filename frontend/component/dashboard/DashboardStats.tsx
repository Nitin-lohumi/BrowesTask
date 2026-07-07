import { motion } from "framer-motion";
import { FaCheckCircle, FaClock, FaRobot, FaTimesCircle } from "react-icons/fa";

function DashboardStats({ state }: { state: any }) {
  const stats = [
    {
      title: "Total Tasks",
      value: state.total || 0,
      icon: <FaRobot />,
      color: "text-blue-600",
      bg: "bg-blue-100",
    },
    {
      title: "Running",
      value: state.Running || 0,
      icon: <FaClock />,
      color: "text-yellow-600",
      bg: "bg-yellow-100",
    },
    {
      title: "Completed",
      value: state.completed || 0,
      icon: <FaCheckCircle />,
      color: "text-green-600",
      bg: "bg-green-100",
    },
    {
      title: "Failed",
      value: state.failed || 0,
      icon: <FaTimesCircle />,
      color: "text-red-600",
      bg: "bg-red-100",
    },
  ];

  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
      {stats.map((item, index) => (
        <motion.div
          key={item.title}
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.08 }}
          whileHover={{ y: -6, scale: 1.02 }}
          className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">{item.title}</p>
              <h3 className="mt-2 text-4xl font-black text-slate-900">
                {item.value}
              </h3>
            </div>

            <div
              className={`flex h-14 w-14 items-center justify-center rounded-2xl ${item.bg} ${item.color} text-2xl`}
            >
              {item.icon}
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export default DashboardStats;
