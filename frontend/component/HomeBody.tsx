import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaRobot,
  FaChrome,
  FaLinkedin,
  FaAmazon,
  FaGithub,
  FaGoogle,
  FaCheckCircle,
  FaClock,
  FaDatabase,
  FaBolt,
} from "react-icons/fa";
import { HiSparkles } from "react-icons/hi2";
import { Link } from "react-router-dom";

function HomeBody() {
  const examples = [
    "Search iPhone 17 on Amazon and collect first 20 products",
    "Find remote MERN jobs on LinkedIn",
    "Search trending Node.js repos on GitHub",
  ];

  const features = [
    {
      icon: <FaRobot />,
      title: "Prompt Based",
      desc: "User gives one simple prompt. BrowserTask understands the task.",
    },
    {
      icon: <FaChrome />,
      title: "Browser Automation",
      desc: "Runs browser workflows like search, collect, scrape and track.",
    },
    {
      icon: <FaClock />,
      title: "Live Progress",
      desc: "See queued, running, completed and failed status in real-time.",
    },
    {
      icon: <FaDatabase />,
      title: "Task History",
      desc: "Every automation is saved with logs, result and duration.",
    },
  ];

  return (
    <div className="relative overflow-hidden pb-20">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,#dbeafe,transparent_35%),radial-gradient(circle_at_top_right,#ede9fe,transparent_35%),linear-gradient(to_bottom,#ffffff,#f8fafc)]" />

      <motion.div
        animate={{ x: [0, 80, 0], y: [0, -50, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -left-24 top-5 -z-10 h-80 w-80 rounded-full bg-blue-300/25 blur-3xl"
      />

      <motion.div
        animate={{ x: [0, -70, 0], y: [0, 60, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-0 top-40 -z-10 h-96 w-96 rounded-full bg-violet-300/25 blur-3xl"
      />

      <section className="grid min-h-[82vh] items-center gap-14 py-2 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 45 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75 }}
            className="mt-8 max-w-4xl text-5xl font-black leading-[1.05] tracking-tight text-slate-950 md:text-7xl"
          >
            One Prompt.
            <motion.span
              initial={{ opacity: 0, x: -25 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.25, duration: 0.65 }}
              className="block bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent"
            >
              Infinite Browser Actions.
            </motion.span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.6 }}
            className="mt-6 max-w-2xl text-lg leading-8 text-slate-600"
          >
            Tell BrowserTask what you want to do. It will automate the browser,
            track progress, save history and return structured results.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 35, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.45, duration: 0.65 }}
            whileHover={{ scale: 1.015 }}
            className="mt-9 rounded-[1.7rem] border border-slate-200 bg-white p-3 shadow-xl shadow-blue-900/5"
          >
            <div className="rounded-2xl bg-slate-50 p-5">
              <p className="mb-3 text-sm font-semibold text-slate-500">
                Try a prompt
              </p>

              <motion.div
                whileHover={{ y: -3 }}
                className="relative rounded-2xl border border-slate-200 bg-white p-5 text-slate-700"
              >
                Search wireless headphones on Amazon under ₹3000 and collect the
                top products.
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.9, repeat: Infinity }}
                  className="ml-1 inline-block h-5 w-[2px] translate-y-1 bg-blue-600"
                />
              </motion.div>

              <div className="mt-5 flex flex-wrap gap-3">
                <motion.div
                  whileHover={{ y: -4, scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                >
                  <Link
                    to="/dashboard"
                    className="inline-flex items-center gap-3 rounded-2xl bg-blue-600 px-6 py-3 font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:bg-blue-700"
                  >
                    Automate Now
                    <FaArrowRight />
                  </Link>
                </motion.div>

                <motion.div
                  whileHover={{ y: -4, scale: 1.03 }}
                  className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-600"
                >
                  <FaBolt className="text-blue-600" />
                  No script required
                </motion.div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="show"
            variants={{
              hidden: {},
              show: {
                transition: { staggerChildren: 0.08, delayChildren: 0.65 },
              },
            }}
            className="mt-8 flex flex-wrap gap-3"
          >
            {[
              { icon: <FaAmazon />, name: "Amazon" },
              { icon: <FaLinkedin />, name: "LinkedIn" },
              { icon: <FaGoogle />, name: "Google" },
              { icon: <FaGithub />, name: "GitHub" },
            ].map((item) => (
              <motion.div
                key={item.name}
                variants={{
                  hidden: { opacity: 0, y: 18 },
                  show: { opacity: 1, y: 0 },
                }}
                whileHover={{ y: -5, scale: 1.05 }}
                className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 shadow-sm"
              >
                <span className="text-blue-600">{item.icon}</span>
                {item.name}
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 45 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.15 }}
          className="relative"
        >
          <motion.div
            animate={{ y: [0, -10, 0], rotate: [0, 0.6, 0, -0.6, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-2xl shadow-slate-900/10"
          >
            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-yellow-400" />
                <span className="h-3 w-3 rounded-full bg-green-400" />
              </div>

              <motion.span
                animate={{ scale: [1, 1.08, 1], opacity: [1, 0.7, 1] }}
                transition={{ duration: 1.4, repeat: Infinity }}
                className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-700"
              >
                RUNNING
              </motion.span>
            </div>

            <div className="rounded-[1.5rem] bg-slate-950 p-6 text-white">
              <p className="text-sm text-slate-400">Current Task</p>
              <h3 className="mt-1 text-2xl font-bold">Amazon Product Search</h3>

              <motion.div
                whileHover={{ scale: 1.02 }}
                className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4"
              >
                <p className="text-xs uppercase tracking-widest text-slate-500">
                  Prompt
                </p>
                <p className="mt-2 text-slate-200">
                  Search wireless headphones under ₹3000
                </p>
              </motion.div>

              <div className="mt-6 space-y-4">
                {[
                  ["Opening browser", true],
                  ["Navigating to Amazon", true],
                  ["Searching products", true],
                  ["Collecting results", false],
                ].map(([text, done], index) => (
                  <motion.div
                    key={String(text)}
                    initial={{ opacity: 0, x: -18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 + index * 0.18 }}
                    className="flex items-center gap-3"
                  >
                    <motion.span
                      animate={
                        done
                          ? {}
                          : { scale: [1, 1.15, 1], opacity: [1, 0.7, 1] }
                      }
                      transition={{ duration: 1.1, repeat: Infinity }}
                      className={`flex h-7 w-7 items-center justify-center rounded-full ${
                        done
                          ? "bg-green-500/20 text-green-400"
                          : "bg-blue-500/20 text-blue-400"
                      }`}
                    >
                      {done ? <FaCheckCircle /> : <FaClock />}
                    </motion.span>
                    <span className="text-sm text-slate-300">{text}</span>
                  </motion.div>
                ))}
              </div>

              <div className="mt-7">
                <div className="mb-2 flex justify-between text-xs text-slate-400">
                  <span>Progress</span>
                  <span>99%</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    animate={{
                      width: [
                        "4%",
                        "12%",
                        "20%",
                        "28%",
                        "36%",
                        "44%",
                        "52%",
                        "60%",
                        "99%",
                      ],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      repeatType: "loop",
                      ease: "easeInOut",
                    }}
                    className="h-full rounded-full bg-linear-to-r from-blue-500 to-violet-500"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, -8, 0], scale: [1, 1.02, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-15 -left-5 hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-xl md:block"
          >
            <p className="text-sm font-semibold text-slate-500">
              Results found
            </p>
            <h4 className="mt-1 text-3xl font-black text-slate-900">24</h4>
          </motion.div>
        </motion.div>
      </section>

      <section className="py-10">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.12 } },
          }}
          className="grid gap-4 md:grid-cols-3"
        >
          {examples.map((item) => (
            <motion.div
              key={item}
              variants={{
                hidden: { opacity: 0, y: 25 },
                show: { opacity: 1, y: 0 },
              }}
              whileHover={{ y: -8, scale: 1.025 }}
              whileTap={{ scale: 0.98 }}
              className="rounded-3xl border border-slate-200 bg-white p-6 text-slate-600 shadow-sm"
            >
              “{item}”
            </motion.div>
          ))}
        </motion.div>
      </section>

      <section className="py-16">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mb-10"
        >
          <h2 className="text-4xl font-black text-slate-950">
            Built for real automation workflows
          </h2>
          <p className="mt-3 text-slate-500">
            Simple prompt input, powerful automation engine, clean task
            tracking.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                delay: index * 0.08,
                type: "spring",
                stiffness: 120,
              }}
              viewport={{ once: true }}
              whileHover={{ y: -12, scale: 1.035 }}
              className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition hover:shadow-xl"
            >
              <motion.div
                whileHover={{ rotate: 360, scale: 1.15 }}
                transition={{ duration: 0.7 }}
                className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-2xl text-blue-600"
              >
                {item.icon}
              </motion.div>
              <h3 className="text-xl font-bold text-slate-900">{item.title}</h3>
              <p className="mt-3 leading-7 text-slate-500">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default HomeBody;
