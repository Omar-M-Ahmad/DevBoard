"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  DEVELOPER_PROFILE,
  INITIAL_ACTIVITY,
  INITIAL_NOTIFICATIONS,
  INITIAL_PROJECTS,
  INITIAL_TASKS,
} from "@/lib/mock-data";
import { generateId, readStorage, STORAGE_KEYS, writeStorage } from "@/lib/storage";
import type {
  ActivityItem,
  NotificationItem,
  Project,
  ProjectStatus,
  Task,
  TaskPriority,
  TaskStatus,
  ToastMessage,
} from "@/lib/types";

interface DevBoardSnapshot {
  projects: Project[];
  tasks: Task[];
  activity: ActivityItem[];
  notifications: NotificationItem[];
}

const SERVER_SNAPSHOT: DevBoardSnapshot = {
  projects: INITIAL_PROJECTS,
  tasks: INITIAL_TASKS,
  activity: INITIAL_ACTIVITY,
  notifications: INITIAL_NOTIFICATIONS,
};

let clientSnapshot: DevBoardSnapshot | null = null;
const listeners = new Set<() => void>();

function loadClientSnapshot(): DevBoardSnapshot {
  if (clientSnapshot) {
    return clientSnapshot;
  }
  clientSnapshot = {
    projects: readStorage<Project[]>(STORAGE_KEYS.projects, INITIAL_PROJECTS),
    tasks: readStorage<Task[]>(STORAGE_KEYS.tasks, INITIAL_TASKS),
    activity: readStorage<ActivityItem[]>(STORAGE_KEYS.activity, INITIAL_ACTIVITY),
    notifications: readStorage<NotificationItem[]>(
      STORAGE_KEYS.notifications,
      INITIAL_NOTIFICATIONS
    ),
  };
  return clientSnapshot;
}

function emitChange() {
  for (const listener of listeners) {
    listener();
  }
}

function updateClientSnapshot(next: DevBoardSnapshot) {
  clientSnapshot = next;
  writeStorage(STORAGE_KEYS.projects, next.projects);
  writeStorage(STORAGE_KEYS.tasks, next.tasks);
  writeStorage(STORAGE_KEYS.activity, next.activity);
  writeStorage(STORAGE_KEYS.notifications, next.notifications);
  emitChange();
}

function subscribe(listener: () => void) {
  listeners.add(listener);

  const handleStorage = (event: StorageEvent) => {
    if (
      event.key &&
      Object.values(STORAGE_KEYS).includes(
        event.key as (typeof STORAGE_KEYS)[keyof typeof STORAGE_KEYS]
      )
    ) {
      clientSnapshot = null;
      emitChange();
    }
  };

  window.addEventListener("storage", handleStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", handleStorage);
  };
}

function getServerSnapshot(): DevBoardSnapshot {
  return SERVER_SNAPSHOT;
}

export interface CreateProjectInput {
  name: string;
  description: string;
  status: ProjectStatus;
  progress: number;
  tags: string[];
  dueDate: string;
  lead?: string;
}

export interface CreateTaskInput {
  title: string;
  description: string;
  projectId: string;
  status: TaskStatus;
  priority: TaskPriority;
  assignee: string;
  dueDate: string;
}

interface DevBoardContextValue {
  projects: Project[];
  tasks: Task[];
  activity: ActivityItem[];
  notifications: NotificationItem[];
  toasts: ToastMessage[];
  globalSearch: string;
  setGlobalSearch: (value: string) => void;
  addProject: (input: CreateProjectInput) => Project;
  addTask: (input: CreateTaskInput) => Task;
  updateTaskStatus: (taskId: string, status: TaskStatus) => void;
  deleteTask: (taskId: string) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  resetDemoData: () => void;
  dismissToast: (id: string) => void;
  pushToast: (message: string, tone?: ToastMessage["tone"]) => void;
}

const DevBoardContext = createContext<DevBoardContextValue | null>(null);

export function DevBoardProvider({ children }: { children: ReactNode }) {
  const snapshot = useSyncExternalStore(
    subscribe,
    loadClientSnapshot,
    getServerSnapshot
  );

  const [globalSearch, setGlobalSearch] = useState("");
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const pushToast = useCallback(
    (message: string, tone: ToastMessage["tone"] = "success") => {
      const id = generateId("toast");
      setToasts((prev) => [...prev.slice(-2), { id, message, tone }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((item) => item.id !== id));
      }, 3200);
    },
    []
  );

  const addProject = useCallback(
    (input: CreateProjectInput): Project => {
      const current = loadClientSnapshot();
      const project: Project = {
        id: generateId("proj"),
        name: input.name.trim(),
        description: input.description.trim(),
        status: input.status,
        progress: Math.min(100, Math.max(0, Math.round(input.progress))),
        tags: input.tags.filter(Boolean),
        dueDate: input.dueDate,
        updatedAt: "Just now",
        lead: input.lead?.trim() || DEVELOPER_PROFILE.name,
      };

      const activityItem: ActivityItem = {
        id: generateId("act"),
        type: "project_created",
        actor: DEVELOPER_PROFILE.name,
        title: "Created project",
        target: project.name,
        timestamp: "Just now",
      };

      updateClientSnapshot({
        ...current,
        projects: [project, ...current.projects],
        activity: [activityItem, ...current.activity].slice(0, 14),
      });

      pushToast(`Project "${project.name}" created`, "success");
      return project;
    },
    [pushToast]
  );

  const addTask = useCallback(
    (input: CreateTaskInput): Task => {
      const current = loadClientSnapshot();
      const today = new Date().toISOString().slice(0, 10);
      const task: Task = {
        id: generateId("task"),
        title: input.title.trim(),
        description: input.description.trim(),
        projectId: input.projectId,
        status: input.status,
        priority: input.priority,
        assignee: input.assignee.trim() || DEVELOPER_PROFILE.name,
        dueDate: input.dueDate,
        createdAt: today,
      };

      const activityItem: ActivityItem = {
        id: generateId("act"),
        type: task.status === "Done" ? "task_completed" : "task_created",
        actor: DEVELOPER_PROFILE.name,
        title: task.status === "Done" ? "Completed task" : "Created task",
        target: task.title,
        timestamp: "Just now",
      };

      updateClientSnapshot({
        ...current,
        tasks: [task, ...current.tasks],
        activity: [activityItem, ...current.activity].slice(0, 14),
      });

      pushToast(`Task "${task.title}" added`, "success");
      return task;
    },
    [pushToast]
  );

  const updateTaskStatus = useCallback(
    (taskId: string, status: TaskStatus) => {
      const current = loadClientSnapshot();
      const targetTask = current.tasks.find((task) => task.id === taskId);
      if (!targetTask || targetTask.status === status) {
        return;
      }

      const nextTasks = current.tasks.map((task) =>
        task.id === taskId ? { ...task, status } : task
      );

      const activityItem: ActivityItem = {
        id: generateId("act"),
        type: status === "Done" ? "task_completed" : "task_updated",
        actor: DEVELOPER_PROFILE.name,
        title: status === "Done" ? "Completed task" : `Moved to ${status}`,
        target: targetTask.title,
        timestamp: "Just now",
      };

      updateClientSnapshot({
        ...current,
        tasks: nextTasks,
        activity: [activityItem, ...current.activity].slice(0, 14),
      });

      pushToast(`Task marked as ${status}`, status === "Done" ? "success" : "info");
    },
    [pushToast]
  );

  const deleteTask = useCallback(
    (taskId: string) => {
      const current = loadClientSnapshot();
      const targetTask = current.tasks.find((task) => task.id === taskId);
      if (!targetTask) {
        return;
      }

      const nextTasks = current.tasks.filter((task) => task.id !== taskId);
      const activityItem: ActivityItem = {
        id: generateId("act"),
        type: "task_deleted",
        actor: DEVELOPER_PROFILE.name,
        title: "Deleted task",
        target: targetTask.title,
        timestamp: "Just now",
      };

      updateClientSnapshot({
        ...current,
        tasks: nextTasks,
        activity: [activityItem, ...current.activity].slice(0, 14),
      });

      pushToast(`Deleted "${targetTask.title}"`, "warning");
    },
    [pushToast]
  );

  const markNotificationRead = useCallback((id: string) => {
    const current = loadClientSnapshot();
    const nextNotifications = current.notifications.map((item) =>
      item.id === id ? { ...item, read: true } : item
    );
    updateClientSnapshot({
      ...current,
      notifications: nextNotifications,
    });
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    const current = loadClientSnapshot();
    const nextNotifications = current.notifications.map((item) => ({
      ...item,
      read: true,
    }));
    updateClientSnapshot({
      ...current,
      notifications: nextNotifications,
    });
    pushToast("All notifications marked as read", "info");
  }, [pushToast]);

  const resetDemoData = useCallback(() => {
    const initialSnapshot: DevBoardSnapshot = {
      projects: INITIAL_PROJECTS.map((item) => ({ ...item, tags: [...item.tags] })),
      tasks: INITIAL_TASKS.map((item) => ({ ...item })),
      activity: INITIAL_ACTIVITY.map((item) => ({ ...item })),
      notifications: INITIAL_NOTIFICATIONS.map((item) => ({ ...item })),
    };
    updateClientSnapshot(initialSnapshot);
    setGlobalSearch("");
    pushToast("Demo workspace restored to its default state", "success");
  }, [pushToast]);

  const value = useMemo<DevBoardContextValue>(
    () => ({
      projects: snapshot.projects,
      tasks: snapshot.tasks,
      activity: snapshot.activity,
      notifications: snapshot.notifications,
      toasts,
      globalSearch,
      setGlobalSearch,
      addProject,
      addTask,
      updateTaskStatus,
      deleteTask,
      markNotificationRead,
      markAllNotificationsRead,
      resetDemoData,
      dismissToast,
      pushToast,
    }),
    [
      snapshot.projects,
      snapshot.tasks,
      snapshot.activity,
      snapshot.notifications,
      toasts,
      globalSearch,
      addProject,
      addTask,
      updateTaskStatus,
      deleteTask,
      markNotificationRead,
      markAllNotificationsRead,
      resetDemoData,
      dismissToast,
      pushToast,
    ]
  );

  return (
    <DevBoardContext.Provider value={value}>{children}</DevBoardContext.Provider>
  );
}

export function useDevBoard(): DevBoardContextValue {
  const ctx = useContext(DevBoardContext);
  if (!ctx) {
    throw new Error("useDevBoard must be used inside <DevBoardProvider>");
  }
  return ctx;
}
