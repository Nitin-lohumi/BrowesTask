import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaUser,
  FaShieldAlt,
  FaSignOutAlt,
  FaCheckCircle,
  FaEnvelope,
  FaGoogle,
  FaLock,
  FaCircle,
} from "react-icons/fa";
import { useAuthStore } from "../../../store/authStore";
import { useMutation } from "@tanstack/react-query";
import API from "../../../utils/api";
import { useNavigate } from "react-router-dom";
import { useTaskStore } from "../../../store/taskStore";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 28, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring" as const, stiffness: 280, damping: 24 },
  },
};

function Setting() {
  const { user, logout } = useAuthStore();
  const { clearTasks } = useTaskStore();
  const navigate = useNavigate();
  const [logoutConfirm, setLogoutConfirm] = useState(false);

  const logoutMutation = useMutation({
    mutationFn: async () => {
      await API.post("/api/auth/logout");
    },
    onSuccess: () => {
      logout();
      clearTasks();
      navigate("/");
    },
    onError: () => {
      logout();
      clearTasks();
      navigate("/");
    },
  });

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="max-w-4xl mx-auto space-y-5 px-4 py-2"
    >
      {/* Header */}
      <motion.div variants={itemVariants}>
        <h1 className="text-4xl font-black tracking-tight bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 bg-clip-text text-transparent">
          Settings
        </h1>
        <p className="mt-1.5 text-slate-500 font-medium">
          Manage your BrowseTasks account and preferences.
        </p>
      </motion.div>

      {/* Profile Card */}
      <motion.div
        variants={itemVariants}
        whileHover={{ y: -3, boxShadow: "0 20px 40px -12px rgba(99,102,241,0.12)" }}
        className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm transition-shadow duration-300"
      >
        {/* gradient bar */}
        <div className="h-24 bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 relative">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.15),transparent_60%)]" />
        </div>

        <div className="px-6 pb-6">
          {/* Avatar overlapping the gradient */}
          <div className="flex items-end gap-4 -mt-10 mb-4">
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.2 }}
              className="relative"
            >
              {user?.avatar ? (
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="h-20 w-20 rounded-2xl object-cover border-4 border-white shadow-lg"
                />
              ) : (
                <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 text-3xl text-white border-4 border-white shadow-lg">
                  <FaUser />
                </div>
              )}
              {/* online dot */}
              <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-white shadow">
                <FaCircle className="text-emerald-500 text-[10px]" />
              </span>
            </motion.div>

            <div className="pb-1">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-700">
                <FaCheckCircle className="text-[10px]" /> Active
              </span>
            </div>
          </div>

          <h2 className="text-2xl font-black text-slate-900 leading-tight">
            {user?.name}
          </h2>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-500 font-medium">
            <FaEnvelope className="text-slate-400 text-xs shrink-0" />
            {user?.email}
          </p>

          {/* Google badge */}
          <div className="mt-4 inline-flex items-center gap-2 rounded-2xl bg-slate-50 border border-slate-100 px-3.5 py-2 text-xs font-bold text-slate-600">
            <FaGoogle className="text-blue-500" />
            Connected via Google
          </div>
        </div>
      </motion.div>

      {/* Security Card */}
      <motion.div
        variants={itemVariants}
        whileHover={{ y: -3, boxShadow: "0 20px 40px -12px rgba(16,185,129,0.1)" }}
        className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition-shadow duration-300"
      >
        <div className="flex items-center gap-4 mb-5">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-500 text-xl text-white shadow-sm">
            <FaShieldAlt />
          </div>
          <div>
            <h3 className="text-base font-black text-slate-900">Security</h3>
            <p className="text-sm text-slate-500 mt-0.5">
              Session and authentication details
            </p>
          </div>
        </div>

        <div className="space-y-2.5">
          {[
            {
              icon: <FaGoogle className="text-blue-500" />,
              label: "Auth Provider",
              value: "Google OAuth 2.0",
              valueClass: "text-blue-600",
            },
            {
              icon: <FaLock className="text-slate-400" />,
              label: "Session Type",
              value: "JWT + Refresh Token",
              valueClass: "text-slate-600",
            },
            {
              icon: <FaCircle className="text-emerald-500 text-[10px]" />,
              label: "Status",
              value: "Active Session",
              valueClass: "text-emerald-600",
            },
          ].map((row, i) => (
            <motion.div
              key={row.label}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.07 }}
              className="flex items-center justify-between rounded-2xl bg-slate-50 border border-slate-100/80 px-4 py-3"
            >
              <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-600">
                <span className="text-base">{row.icon}</span>
                {row.label}
              </div>
              <span className={`text-sm font-black ${row.valueClass}`}>
                {row.value}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Sign Out Card */}
      <motion.div
        variants={itemVariants}
        className="relative overflow-hidden rounded-3xl border border-rose-100/80 bg-white p-6 shadow-sm"
      >
        <div className="flex items-center gap-4 mb-5">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-400 to-pink-500 text-xl text-white shadow-sm">
            <FaSignOutAlt />
          </div>
          <div>
            <h3 className="text-base font-black text-slate-900">Sign Out</h3>
            <p className="text-sm text-slate-500 mt-0.5">
              End your current session securely
            </p>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {!logoutConfirm ? (
            <motion.button
              key="signout-btn"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setLogoutConfirm(true)}
              className="w-full rounded-2xl border border-rose-200 bg-gradient-to-r from-rose-50 to-pink-50 py-3.5 text-sm font-bold text-rose-600 hover:from-rose-100 hover:to-pink-100 transition-all cursor-pointer"
            >
              Sign Out
            </motion.button>
          ) : (
            <motion.div
              key="confirm-block"
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 350, damping: 28 }}
              className="space-y-4"
            >
              <div className="rounded-2xl bg-rose-50 border border-rose-100 px-4 py-3 text-center">
                <p className="text-sm font-bold text-rose-700">
                  Are you sure you want to sign out?
                </p>
                <p className="mt-0.5 text-xs text-rose-500">
                  You'll need to log in again to access your dashboard.
                </p>
              </div>
              <div className="flex gap-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setLogoutConfirm(false)}
                  className="flex-1 rounded-2xl border border-slate-200 bg-white py-3 text-sm font-bold text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Cancel
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => logoutMutation.mutate()}
                  disabled={logoutMutation.isPending}
                  className="flex-1 rounded-2xl bg-gradient-to-r from-rose-500 to-pink-600 py-3 text-sm font-bold text-white shadow-md shadow-rose-500/25 hover:from-rose-600 hover:to-pink-700 transition-all cursor-pointer disabled:opacity-60"
                >
                  {logoutMutation.isPending ? (
                    <span className="flex items-center justify-center gap-2">
                      <motion.span
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                        className="inline-block h-3.5 w-3.5 rounded-full border-2 border-white border-t-transparent"
                      />
                      Signing out...
                    </span>
                  ) : (
                    "Yes, Sign Out"
                  )}
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}

export default Setting;
