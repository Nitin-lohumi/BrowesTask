import { useEffect } from "react";
import { socket } from "../utils/socket";
import { useAuthStore } from "../store/authStore";
import { useTaskStore } from "../store/taskStore";

function useSocket() {
  const { user, isAuthenticated } = useAuthStore();
  const { upsertTask } = useTaskStore();

  useEffect(() => {
    if (!isAuthenticated || !user) return;

    socket.connect();

    socket.on("connect", () => {
      socket.emit("join", user._id);
    });

    socket.on("task-update", (task) => {
      upsertTask(task);
    });

    return () => {
      socket.off("task-update");
      socket.off("connect");
      socket.disconnect();
    };
  }, [isAuthenticated, user]);

  return null;
}

export default useSocket;
