import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import { useLocation } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import { MdOutlineMenu } from "react-icons/md";
import { CgMenuMotion } from "react-icons/cg";
import API from "../utils/api";
import { UseMobileStates } from "../store/MobileState";

function NavBarHeader() {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, user, setUser } = useAuthStore();
  const { setMenuClick, MenuClick } = UseMobileStates();

  const handleGoogleSuccess = async (credentialResponse: any) => {
    try {
      const res = await API.post("/api/auth/google", {
        credential: credentialResponse.credential,
      });

      setUser(res.data.user);

      navigate("/dashboard");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="sticky top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur"
    >
      <div className="mx-auto flex h-16 max-w-8xl items-center justify-between px-5">
        <Link
          to="/"
          className="text-2xl font-bold tracking-tight text-slate-900"
        >
          Browse<span className="text-blue-600">Task</span>
        </Link>

        <div className="flex items-center gap-4">
          {isAuthenticated ? (
            <>
              <Link
                to="/dashboard"
                className="lg:flex hidden flex-col items-center md:gap-2 rounded-lg text-blue-600 md:px-4  md:py-2 transition"
              >
                Dashboard
                <span
                  className={`${location.pathname.startsWith("/dashboard") ? "border-2 w-full border-blue-700" : ""}`}
                ></span>
              </Link>

              <div className="flex items-center gap-3">
                <img
                  src={user?.avatar!}
                  alt={user?.name}
                  referrerPolicy="no-referrer"
                  className="h-10 w-10 rounded-full"
                />

                <div className="md:block hidden">
                  <h3 className="font-semibold">{user?.name}</h3>
                  <p className="text-xs text-gray-500">{user?.email}</p>
                </div>
              </div>
            </>
          ) : (
            <GoogleLogin
              onSuccess={handleGoogleSuccess}
              onError={() => console.log("Login Failed")}
              theme="outline"
              text="signin_with"
              shape="pill"
              size="large"
            />
          )}
          <motion.div className="flex lg:hidden">
            {!MenuClick ? (
              <MdOutlineMenu size={30} onClick={setMenuClick} />
            ) : (
              <CgMenuMotion size={30} onClick={setMenuClick} />
            )}
          </motion.div>
        </div>
      </div>
    </motion.header>
  );
}

export default NavBarHeader;
