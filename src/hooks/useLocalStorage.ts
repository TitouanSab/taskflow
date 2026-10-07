import { useEffect, useState } from "react";


export function useLocalStorage<T>(key: string, initialValue: T) {
  // Lecture : une seule fois, au premier rendu
  const [value, setValue] = useState<T>(() => {
    const saved = localStorage.getItem(key);

    if (saved === null) return initialValue;

    try {
      return JSON.parse(saved) as T;
    } catch {
      return initialValue;
    }
  });

  // Écriture après chaque changement
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue] as const;
}