"use client";

import { useEffect, useMemo, useState } from "react";
import { format } from "date-fns";

type Course = { id: string; name: string; color: string | null };

type Assignment = {
  id: string;
  title: string;
  dueDate: string;
  status: "not_started" | "completed";
  course: Course;
};

function startOfDayLocal(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

function isSameDayLocal(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export default function DashboardClient() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [newCourseName, setNewCourseName] = useState("");
  const [newAssignmentTitle, setNewAssignmentTitle] = useState("");
  const [newAssignmentCourseId, setNewAssignmentCourseId] = useState("");
  const [newAssignmentDue, setNewAssignmentDue] = useState("");

  async function refresh() {
    setLoading(true);
    setError(null);
    try {
      const [cRes, aRes] = await Promise.all([
        fetch("/api/courses"),
        fetch("/api/assignments"),
      ]);
      const cJson: unknown = await cRes.json();
      const aJson: unknown = await aRes.json();

      const c = cJson as { ok?: boolean; error?: string; courses?: Course[] };
      const a = aJson as { ok?: boolean; error?: string; assignments?: Assignment[] };

      if (!cRes.ok || !c.ok) {
        throw new Error(c.error || "Failed to load courses");
      }
      if (!aRes.ok || !a.ok) {
        throw new Error(a.error || "Failed to load assignments");
      }

      const courseList = (c.courses || []) as Course[];
      const assignmentList = (a.assignments || []) as Assignment[];

      setCourses(courseList);
      setAssignments(
        assignmentList.map((x) => ({
          ...x,
          dueDate: new Date(x.dueDate).toISOString(),
        }))
      );
      if (!newAssignmentCourseId && courseList?.[0]?.id) {
        setNewAssignmentCourseId(courseList[0].id);
      }
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Failed to load");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const buckets = useMemo(() => {
    const now = new Date();
    const todayStart = startOfDayLocal(now);
    const next7 = new Date(todayStart);
    next7.setDate(next7.getDate() + 7);

    const open = assignments.filter((a) => a.status !== "completed");
    const parsed = open.map((a) => ({ ...a, due: new Date(a.dueDate) }));

    const overdue = parsed.filter((a) => a.due < now && !isSameDayLocal(a.due, now));
    const today = parsed.filter((a) => isSameDayLocal(a.due, now));
    const dueNext = parsed.filter((a) => a.due >= todayStart && a.due < next7 && !isSameDayLocal(a.due, now));

    return { overdue, today, dueNext };
  }, [assignments]);

  async function createCourse() {
    const name = newCourseName.trim();
    if (!name) return;
    const res = await fetch("/api/courses", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name }),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok || !json.ok) {
      setError(json.error || "Create course failed");
      return;
    }
    setNewCourseName("");
    await refresh();
  }

  async function deleteCourse(id: string) {
    const res = await fetch(`/api/courses/${id}`, { method: "DELETE" });
    const json = await res.json().catch(() => ({}));
    if (!res.ok || !json.ok) {
      setError(json.error || "Delete course failed");
      return;
    }
    await refresh();
  }

  async function createAssignment() {
    const title = newAssignmentTitle.trim();
    if (!title || !newAssignmentCourseId || !newAssignmentDue) return;
    const dueIso = new Date(newAssignmentDue).toISOString();

    const res = await fetch("/api/assignments", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ title, courseId: newAssignmentCourseId, dueDate: dueIso }),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok || !json.ok) {
      setError(json.error || "Create assignment failed");
      return;
    }
    setNewAssignmentTitle("");
    setNewAssignmentDue("");
    await refresh();
  }

  async function toggleComplete(a: Assignment) {
    const next = a.status === "completed" ? "not_started" : "completed";
    const res = await fetch(`/api/assignments/${a.id}`, {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ status: next }),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok || !json.ok) {
      setError(json.error || "Update assignment failed");
      return;
    }
    await refresh();
  }

  function Section({ title, items }: { title: string; items: { id: string; title: string; due: Date; course: Course; status: string }[] }) {
    return (
      <section className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold">{title}</h2>
          <span className="text-xs text-zinc-500">{items.length}</span>
        </div>
        <div className="mt-4 space-y-2 text-sm">
          {items.length === 0 ? (
            <div className="rounded-lg border border-dashed border-zinc-200 p-3 text-zinc-600">Nothing here.</div>
          ) : (
            items.map((a) => (
              <div key={a.id} className="flex items-start justify-between gap-3 rounded-lg border border-zinc-200 p-3">
                <div className="min-w-0">
                  <div className="truncate font-medium text-zinc-900">{a.title}</div>
                  <div className="mt-1 text-xs text-zinc-500">
                    {a.course.name} • {format(a.due, "EEE, MMM d, h:mm a")}
                  </div>
                </div>
                <button
                  type="button"
                  className="shrink-0 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-semibold hover:bg-zinc-50"
                  onClick={() => toggleComplete(a as unknown as Assignment)}
                >
                  Mark done
                </button>
              </div>
            ))
          )}
        </div>
      </section>
    );
  }

  return (
    <div className="space-y-8">
      {error ? (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-3">
        <Section title="Due Next (7 days)" items={buckets.dueNext} />
        <Section title="Overdue" items={buckets.overdue} />
        <Section title="Today’s tasks" items={buckets.today} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold">Classes</h2>
          </div>

          <div className="mt-4 flex gap-2">
            <input
              className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm outline-none focus:border-zinc-400"
              placeholder="e.g. CS101"
              value={newCourseName}
              onChange={(e) => setNewCourseName(e.target.value)}
            />
            <button
              type="button"
              className="rounded-lg bg-zinc-900 px-3 py-2 text-sm font-semibold text-white hover:bg-zinc-800"
              onClick={createCourse}
            >
              Add
            </button>
          </div>

          <div className="mt-4 space-y-2">
            {loading ? (
              <div className="text-sm text-zinc-600">Loading…</div>
            ) : courses.length === 0 ? (
              <div className="rounded-lg border border-dashed border-zinc-200 p-3 text-sm text-zinc-600">
                Add your first class.
              </div>
            ) : (
              courses.map((c) => (
                <div key={c.id} className="flex items-center justify-between gap-3 rounded-lg border border-zinc-200 p-3">
                  <div className="min-w-0 truncate text-sm font-medium text-zinc-900">{c.name}</div>
                  <button
                    type="button"
                    className="shrink-0 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-semibold hover:bg-zinc-50"
                    onClick={() => deleteCourse(c.id)}
                  >
                    Delete
                  </button>
                </div>
              ))
            )}
          </div>
        </section>

        <section className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold">Assignments</h2>
          </div>

          <div className="mt-4 space-y-2">
            <input
              className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm outline-none focus:border-zinc-400"
              placeholder="e.g. Problem Set 1"
              value={newAssignmentTitle}
              onChange={(e) => setNewAssignmentTitle(e.target.value)}
            />

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <select
                className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm outline-none focus:border-zinc-400"
                value={newAssignmentCourseId}
                onChange={(e) => setNewAssignmentCourseId(e.target.value)}
              >
                <option value="" disabled>
                  Select class
                </option>
                {courses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>

              <input
                className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm outline-none focus:border-zinc-400"
                type="datetime-local"
                value={newAssignmentDue}
                onChange={(e) => setNewAssignmentDue(e.target.value)}
              />
            </div>

            <button
              type="button"
              className="w-full rounded-lg bg-zinc-900 px-3 py-2 text-sm font-semibold text-white hover:bg-zinc-800 disabled:opacity-60"
              onClick={createAssignment}
              disabled={!newAssignmentTitle.trim() || !newAssignmentCourseId || !newAssignmentDue}
            >
              Add assignment
            </button>
          </div>

          <div className="mt-4 space-y-2">
            {loading ? (
              <div className="text-sm text-zinc-600">Loading…</div>
            ) : assignments.length === 0 ? (
              <div className="rounded-lg border border-dashed border-zinc-200 p-3 text-sm text-zinc-600">
                Add your first assignment.
              </div>
            ) : (
              assignments.map((a) => (
                <div key={a.id} className="flex items-start justify-between gap-3 rounded-lg border border-zinc-200 p-3">
                  <div className="min-w-0">
                    <div className="truncate text-sm font-medium text-zinc-900">{a.title}</div>
                    <div className="mt-1 text-xs text-zinc-500">
                      {a.course.name} • {format(new Date(a.dueDate), "EEE, MMM d, h:mm a")}
                    </div>
                  </div>
                  <button
                    type="button"
                    className="shrink-0 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-semibold hover:bg-zinc-50"
                    onClick={() => toggleComplete(a)}
                  >
                    {a.status === "completed" ? "Undo" : "Done"}
                  </button>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
