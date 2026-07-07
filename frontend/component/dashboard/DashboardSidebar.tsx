import { useCallback, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaChartPie,
  FaCheckCircle,
  FaClock,
  FaCog,
  FaHistory,
  FaPlus,
} from "react-icons/fa";
import { UseMobileStates } from "../../store/MobileState";
import { useNavigate, useLocation } from "react-router-dom";
const links = [
  { icon: <FaChartPie />, label: "Overview", path: "/dashboard" },
  { icon: <FaPlus />, label: "New Task", path: "/dashboard/new-task" },
  { icon: <FaClock />, label: "Running", path: "/dashboard/RunningTask" },
  { icon: <FaHistory />, label: "History", path: "/dashboard/History" },
  {
    icon: <FaCheckCircle />,
    label: "Completed",
    path: "/dashboard/CompleteTask",
  },
  { icon: <FaCog />, label: "Settings", path: "/dashboard/Setting" },
];
function DashboardSidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { MenuClick, setMenuClick } = UseMobileStates();
  const menuRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        MenuClick &&
        menuRef.current &&
        !menuRef.current.contains(event.target as Node)
      ) {
        setMenuClick();
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [MenuClick, setMenuClick]);

  const handleSwitch = useCallback(
    (path: string) => {
      navigate(path);
      if (MenuClick) {
        setMenuClick();
      }
    },
    [navigate, MenuClick],
  );

  return (
    <>
      <AnimatePresence>
        {MenuClick && (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-black/30 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.aside
              ref={menuRef}
              className="fixed left-0 top-16 z-50 h-[calc(100vh-4rem)] w-[70%] bg-white p-4 shadow-xl lg:hidden"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.3 }}
            >
              <div className="space-y-4">
                {links.map((item, i) => (
                  <motion.button
                    key={item.label}
                    whileHover={{ x: 5 }}
                    whileTap={{ scale: 0.97 }}
                    initial={{ x: -30, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{
                      duration: 0.75,
                      delay: i * 0.02,
                    }}
                    onClick={() => handleSwitch(item?.path)}
                    className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left font-semibold transition ${
                      location.pathname == item.path
                        ? "bg-blue-600 text-white shadow-lg shadow-blue-600/25"
                        : "text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    {item.icon}
                    {item.label}
                  </motion.button>
                ))}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <motion.aside
        initial={{ opacity: 0, x: -25 }}
        animate={{ opacity: 1, x: 0 }}
        className="hidden rounded-3xl border border-slate-200 bg-white p-4 shadow-sm lg:block min-h-[calc(100vh-8rem)]"
      >
        <div className="space-y-2">
          {links.map((item) => (
            <motion.button
              key={item.label}
              whileHover={{ x: 5 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleSwitch(item.path)}
              className={`flex w-full items-center gap-3 cursor-pointer rounded-2xl px-4 py-3 text-left font-semibold transition ${
                location.pathname == item.path
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-600/25"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              {item.icon}
              {item.label}
            </motion.button>
          ))}
        </div>
      </motion.aside>
    </>
  );
}

export default DashboardSidebar;
