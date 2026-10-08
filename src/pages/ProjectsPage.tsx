import { useEffect, useState } from "react";
import { Link } from "react-router";
import { api } from "../api";
import type { ProjectWithTasks } from "../types";

export function ProjectsPage() {
  const [projects, setProjects] = useState<ProjectWithTasks[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;

    api
      .getProjects()
      .then((data) => {
        if (!ignore) setProjects(data);
      })
      .catch(() => {
        if (!ignore) {
          setError("Impossible de charger les projets.");
        }
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, []);

  if (loading) {
    return <p>Chargement…</p>;
  }

  if (error) {
    return <p className="error">{error}</p>;
  }

  return (
    <section>
      <header className="page-header">
        <div>
          <h1>Projets</h1>
          <p className="muted">
            Tous vos projets TaskFlow.
          </p>
        </div>

        <Link to="/projects/new" className="button">
          + Nouveau projet
        </Link>
      </header>

      {projects.length === 0 ? (
        <p className="empty">Aucun projet.</p>
      ) : (
        <ul className="project-grid">
          {projects.map((p) => {
            const done = p.tasks.filter(
              (t) => t.status === "done",
            ).length;

            return (
              <li key={p.id}>
                <Link
                  to={`/projects/${p.id}`}
                  className="project-card"
                >
                  <h2>{p.name}</h2>

                  <p className="muted">
                    {p.description}
                  </p>

                  <p className="small">
                    {done} / {p.tasks.length} tâche(s)
                    terminée(s)
                  </p>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}