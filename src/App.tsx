import { useEffect, useState } from "react";

import { Card } from "./components/Card";
import { FilterBar } from "./components/FilterBar";
import { FocusTimer } from "./components/FocusTimer";
import { TaskForm } from "./components/TaskForm";
import { TaskList } from "./components/TaskList";
import { ThemeToggle } from "./components/ThemeToggle";

import { ThemeProvider } from "./context/ThemeContext";
import { useLocalStorage } from "./hooks/useLocalStorage";

import {
  nextStatus,
  type Filter,
  type Priority,
  type Task,
} from "./types";

function Board() {
  const [tasks, setTasks] = useLocalStorage<Task[]>(
    "taskflow-tasks",
    [],
  );

  const [filter, setFilter] = useState<Filter>("all");

  const visible =
    filter === "all"
      ? tasks
      : tasks.filter((task) => task.status === filter);

  const remaining = tasks.filter(
    (task) => task.status !== "done",
  ).length;

  // Met à jour le titre de l'onglet
  useEffect(() => {
    document.title =
      remaining > 0 ? `(${remaining}) TaskFlow` : "TaskFlow";
  }, [remaining]);

  function add(title: string, priority: Priority) {
    setTasks((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        title,
        status: "todo",
        priority,
      },
    ]);
  }

  function cycle(id: string) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, status: nextStatus(task.status) }
          : task,
      ),
    );
  }

  function remove(id: string) {
    setTasks((prev) =>
      prev.filter((task) => task.id !== id),
    );
  }

  return (
    <main className="app">
      <header className="topbar">
        <h1>
          TaskFlow <small>{remaining} restante(s)</small>
        </h1>

        <ThemeToggle />
      </header>

      <TaskForm onAdd={add} />

      <FilterBar
        value={filter}
        onChange={setFilter}
      />

      <Card title="Tâches">
        <TaskList
          tasks={visible}
          onCycle={cycle}
          onRemove={remove}
        />
      </Card>

      <Card title="Concentration">
        <FocusTimer />
      </Card>
    </main>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <Board />
    </ThemeProvider>
  );
}