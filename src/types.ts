export type Status = "todo" | "doing" | "done";

export type Priority = 1 | 2 | 3;

export type Filter = "all" | Status;

export type Project = {
  id: string;
  name: string;
  description: string;
};

export type Task = {
  id: string;
  projectId: string;
  title: string;
  status: Status;
  priority: Priority;
};

export const STATUS_LABEL: Record<Status, string> = {
  todo: "À faire",
  doing: "En cours",
  done: "Terminée",
};

export function nextStatus(status: Status): Status {
  if (status === "todo") return "doing";
  if (status === "doing") return "done";
  return "todo";
}

export type NewProject = Omit<Project, "id">;

export type NewTask = Omit<Task, "id">;

export type ProjectWithTasks = Project & {
  tasks: Task[];
};