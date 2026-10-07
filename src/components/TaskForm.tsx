import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";

import type { Priority } from "../types";

type Props = {
  onAdd: (title: string, priority: Priority) => void;
};

export function TaskForm({ onAdd }: Props) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<Priority>(2);

  const inputRef = useRef<HTMLInputElement>(null);

  const error =
    title.length > 80
      ? "Le titre ne peut pas dépasser 80 caractères."
      : "";

  // Focus automatique au premier affichage
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!title.trim() || error) return;

    onAdd(title.trim(), priority);
    setTitle("");

    // Replacer le curseur dans le champ
    inputRef.current?.focus();
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="new-task">
        Nouvelle tâche
      </label>

      <input
        id="new-task"
        ref={inputRef}
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        maxLength={80}
      />

      <select
        aria-label="Priorité"
        value={priority}
        onChange={(e) =>
          setPriority(
            Number(e.target.value) as Priority,
          )
        }
      >
        <option value={1}>Haute</option>
        <option value={2}>Moyenne</option>
        <option value={3}>Basse</option>
      </select>

      <button type="submit">
        Ajouter
      </button>

      {error && <p>{error}</p>}
    </form>
  );
}