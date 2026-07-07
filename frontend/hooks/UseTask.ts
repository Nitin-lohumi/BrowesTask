import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import API from "../utils/api";
import { useAuthStore } from "../store/authStore";
import { Task, useTaskStore } from "../store/taskStore";

export function useTasks() {
  const { user } = useAuthStore();
  const { upsertTask } = useTaskStore();
  const query = useQuery<Task[]>({
    queryKey: ["allTasks", user?._id],
    queryFn: async () => {
      const res = await API.get(`/api/tasks/${user?._id}`);
      return res.data.task || [];
    },
    enabled: !!user?._id,
  });
  useEffect(() => {
    if (query.data) {
      query.data.forEach((t: Task, i: Number) => {
        upsertTask(t);
      });
    }
  }, [query.data, upsertTask]);
  return query;
}
