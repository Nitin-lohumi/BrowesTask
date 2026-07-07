import { create } from "zustand";

export interface Task {
  _id: string;
  prompt: string;
  website: string;
  action: string;
  status: string;
  progress: number;
  currentStep: string;
  logs?: {
    message: string;
    time: string;
  }[];
  result?: any;
  errorMessage?: string;
  updatedAt?: Date | any;
  CreatedAt?: Date | any;
}

interface TaskState {
  tasks: Task[];

  upsertTask: (task: Task) => void;

  clearTasks: () => void;
}

export const useTaskStore = create<TaskState>((set) => ({
  tasks: [],

  upsertTask: (task) =>
    set((state) => {
      const index = state.tasks.findIndex((t) => t._id === task._id);

      if (index === -1) {
        return {
          tasks: [task, ...state.tasks],
        };
      }

      const updated = [...state.tasks];

      updated[index] = task;

      return {
        tasks: updated,
      };
    }),

  clearTasks: () =>
    set({
      tasks: [],
    }),
}));
