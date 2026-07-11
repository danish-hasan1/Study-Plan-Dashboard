import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  CAPABILITIES,
  PHASES,
  COURSES,
  PORTFOLIO_PROJECTS,
  RESOURCES,
  USER,
} from "../data/seed";

const STORAGE_KEY = "ecos-store-v1";

function uid(prefix) {
  return `${prefix}-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
}

export const useStore = create(
  persist(
    (set, get) => ({
      user: USER,
      phases: PHASES,
      courses: COURSES,
      portfolioProjects: PORTFOLIO_PROJECTS,
      capabilities: CAPABILITIES,
      resources: RESOURCES,
      weeklyReviews: [],
      quarterlyReviews: [],
      marketInsights: [],
      interviewTracker: [],
      settings: {
        groqApiKey: "",
        model: "llama-3.3-70b-versatile",
        theme: "light",
      },

      // ---- settings ----
      updateSettings: (patch) =>
        set((s) => ({ settings: { ...s.settings, ...patch } })),

      // ---- courses ----
      updateCourse: (courseId, patch) =>
        set((s) => ({
          courses: s.courses.map((c) =>
            c.id === courseId ? { ...c, ...patch } : c
          ),
        })),
      toggleChecklistItem: (courseId, itemId) =>
        set((s) => ({
          courses: s.courses.map((c) =>
            c.id === courseId
              ? {
                  ...c,
                  checklist: c.checklist.map((it) =>
                    it.id === itemId ? { ...it, done: !it.done } : it
                  ),
                }
              : c
          ),
        })),
      addResourceToCourse: (courseId, resource) =>
        set((s) => ({
          courses: s.courses.map((c) =>
            c.id === courseId
              ? { ...c, resources: [...c.resources, { id: uid("res"), ...resource }] }
              : c
          ),
        })),

      // ---- portfolio ----
      updatePortfolioProject: (projectId, patch) =>
        set((s) => ({
          portfolioProjects: s.portfolioProjects.map((p) =>
            p.id === projectId ? { ...p, ...patch } : p
          ),
        })),
      addPortfolioLink: (projectId, link) =>
        set((s) => ({
          portfolioProjects: s.portfolioProjects.map((p) =>
            p.id === projectId
              ? { ...p, links: [...p.links, { id: uid("link"), ...link }] }
              : p
          ),
        })),

      // ---- capabilities / readiness ----
      updateCapabilityScore: (capabilityId, score) =>
        set((s) => ({
          capabilities: s.capabilities.map((c) =>
            c.id === capabilityId ? { ...c, score } : c
          ),
        })),

      // ---- resources (global) ----
      addResource: (resource) =>
        set((s) => ({ resources: [...s.resources, { id: uid("res"), ...resource }] })),
      removeResource: (id) =>
        set((s) => ({ resources: s.resources.filter((r) => r.id !== id) })),

      // ---- reviews ----
      addWeeklyReview: (review) =>
        set((s) => ({
          weeklyReviews: [{ id: uid("wr"), createdAt: new Date().toISOString(), ...review }, ...s.weeklyReviews],
        })),
      addQuarterlyReview: (review) =>
        set((s) => ({
          quarterlyReviews: [{ id: uid("qr"), createdAt: new Date().toISOString(), ...review }, ...s.quarterlyReviews],
        })),

      // ---- interview tracker ----
      addInterviewEntry: (entry) =>
        set((s) => ({
          interviewTracker: [{ id: uid("int"), ...entry }, ...s.interviewTracker],
        })),
      updateInterviewEntry: (id, patch) =>
        set((s) => ({
          interviewTracker: s.interviewTracker.map((e) =>
            e.id === id ? { ...e, ...patch } : e
          ),
        })),
      removeInterviewEntry: (id) =>
        set((s) => ({
          interviewTracker: s.interviewTracker.filter((e) => e.id !== id),
        })),

      // ---- market insights ----
      addMarketInsight: (insight) =>
        set((s) => ({
          marketInsights: [{ id: uid("mi"), generatedAt: new Date().toISOString(), ...insight }, ...s.marketInsights],
        })),

      // ---- notes (global) ----
      globalNotes: [],
      addGlobalNote: (text) =>
        set((s) => ({
          globalNotes: [{ id: uid("note"), text, createdAt: new Date().toISOString() }, ...s.globalNotes],
        })),
      removeGlobalNote: (id) =>
        set((s) => ({ globalNotes: s.globalNotes.filter((n) => n.id !== id) })),

      // ---- derived helpers ----
      overallReadiness: () => {
        const caps = get().capabilities;
        const total = caps.reduce((sum, c) => sum + c.score * c.weight, 0);
        return Math.round(total);
      },
      currentCourse: () => {
        const courses = get().courses;
        return (
          courses.find((c) => c.status === "in-progress") ||
          courses.find((c) => c.status === "not-started")
        );
      },

      // ---- data management ----
      resetData: () => {
        localStorage.removeItem(STORAGE_KEY);
        window.location.reload();
      },
      exportData: () => {
        const state = get();
        const {
          user,
          phases,
          courses,
          portfolioProjects,
          capabilities,
          resources,
          weeklyReviews,
          quarterlyReviews,
          marketInsights,
          interviewTracker,
          globalNotes,
        } = state;
        return JSON.stringify(
          {
            user,
            phases,
            courses,
            portfolioProjects,
            capabilities,
            resources,
            weeklyReviews,
            quarterlyReviews,
            marketInsights,
            interviewTracker,
            globalNotes,
          },
          null,
          2
        );
      },
      importData: (json) => {
        const parsed = JSON.parse(json);
        set(() => ({ ...parsed }));
      },
    }),
    {
      name: STORAGE_KEY,
    }
  )
);
