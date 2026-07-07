import { motion } from "framer-motion";
import { FaBell, FaMoon, FaShieldAlt, FaUser } from "react-icons/fa";

function Setting() {
  const settings = [
    [<FaUser />, "Profile", "Manage your account information"],
    [<FaBell />, "Notifications", "Task completion and failure alerts"],
    [<FaMoon />, "Theme", "Light and dark mode preferences"],
    [<FaShieldAlt />, "Security", "Login sessions and auth settings"],
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-black text-slate-900">Settings</h1>
        <p className="mt-2 text-slate-500">Manage BrowserTask preferences.</p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {settings.map((item, i) => (
          <motion.div
            key={String(item[1])}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ y: -6 }}
            className="rounded-3xl border bg-white p-6 shadow-sm"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-2xl text-blue-600">
              {item[0]}
            </div>
            <h2 className="mt-5 text-xl font-bold text-slate-900">{item[1]}</h2>
            <p className="mt-2 text-slate-500">{item[2]}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default Setting;