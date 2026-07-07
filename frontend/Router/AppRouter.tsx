import { createBrowserRouter } from "react-router-dom";
import HomePage from "../pages/HomePage";
import DashboardPage from "../pages/DashboardPage";
import DashboardBody from "../component/DashboardBody";
import HomeBody from "../component/HomeBody";
import ProtectedRoute from "./ProtectedRoutes";
import NewTask from "../component/dashboard/InnerPages/NewTask";
import History from "../component/dashboard/InnerPages/History";
import CompleteTask from "../component/dashboard/InnerPages/CompleteTask";
import RunningTask from "../component/dashboard/InnerPages/RunningTask";
import Setting from "../component/dashboard/InnerPages/Setting";
const AppRouter = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
    children: [
      {
        index: true,
        element: <HomeBody />,
      },
    ],
  },

  {
    path: "dashboard",
    element: (
      <ProtectedRoute>
        <DashboardPage />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <DashboardBody />,
      },
      { path: "new-task", element: <NewTask /> },
      { path: "History", element: <History /> },
      { path: "CompleteTask", element: <CompleteTask /> },
      { path: "RunningTask", element: <RunningTask /> },
      { path: "Setting", element: <Setting /> },
    ],
  },
]);
export default AppRouter;
