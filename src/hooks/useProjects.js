import { useState, useEffect, useCallback } from "react";
import { DEFAULT_PROJECTS } from "../data/projects";

const STORAGE_KEY = "portfolio_projects_v4";
// Both keys predate live events and screenshots, so stored projects are merged
// with the current catalogue before the first save.
const LEGACY_KEYS = ["portfolio_projects_v3", "portfolio_projects_v2"];

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : null;
  } catch {
    // Corrupted storage: fall back to defaults.
    return null;
  }
}

// Carry admin-added projects forward while filling in links, screenshots, and
// live event lists that did not exist in the previous catalogue version.
function mergeWithDefaults(parsed) {
  const stored = new Map(parsed.map((project) => [project.id, project]));
  const defaults = DEFAULT_PROJECTS.map((base) => {
    const existing = stored.get(base.id);
    if (!existing) return base;
    stored.delete(base.id);
    return {
      ...existing,
      live_url: existing.live_url || base.live_url,
      img: existing.img || base.img,
      repo_url: existing.repo_url || base.repo_url,
      live_events: existing.live_events || base.live_events,
    };
  });

  return [...defaults, ...stored.values()];
}

function migrateLegacyStorage() {
  for (const key of LEGACY_KEYS) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) continue;
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) continue;
      return mergeWithDefaults(parsed);
    } catch {
      // Try the next legacy key.
    }
  }
  return null;
}

function saveToStorage(projects) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  } catch {
    // Storage unavailable (e.g. private mode), non-fatal.
  }
}

function normaliseTech(tech) {
  if (Array.isArray(tech)) return tech.filter(Boolean);
  return String(tech || "")
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
}

function normaliseFeatures(features) {
  if (Array.isArray(features)) return features.filter(Boolean);
  return String(features || "")
    .split("\n")
    .map((f) => f.trim())
    .filter(Boolean);
}

export function useProjects() {
  const [projects, setProjects] = useState(
    () => loadFromStorage() ?? migrateLegacyStorage() ?? DEFAULT_PROJECTS
  );

  useEffect(() => {
    saveToStorage(projects);
  }, [projects]);

  const addProject = useCallback((data) => {
    const newProject = {
      ...data,
      id: Date.now(),
      img: data.img || "",
      category: data.category || "Full-Stack",
      tech: normaliseTech(data.tech),
      readme: {
        overview: data.overview || "",
        features: normaliseFeatures(data.features),
        highlights: data.highlights || "",
      },
    };
    setProjects((prev) => [...prev, newProject]);
    return newProject;
  }, []);

  const updateProject = useCallback((id, data) => {
    setProjects((prev) =>
      prev.map((p) =>
        p.id === id
          ? {
              ...p,
              ...data,
              category: data.category || p.category || "Full-Stack",
              tech: normaliseTech(data.tech || p.tech),
              readme: {
                overview: data.overview || p.readme?.overview || "",
                features: normaliseFeatures(data.features ?? p.readme?.features),
                highlights: data.highlights || p.readme?.highlights || "",
              },
            }
          : p
      )
    );
  }, []);

  const deleteProject = useCallback((id) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const resetToDefaults = useCallback(() => {
    setProjects(DEFAULT_PROJECTS);
  }, []);

  return { projects, addProject, updateProject, deleteProject, resetToDefaults };
}
