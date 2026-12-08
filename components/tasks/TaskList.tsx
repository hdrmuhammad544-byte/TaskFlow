
"use client";

import { useState } from "react";
import { Search, CalendarDays } from "lucide-react";
import { initialTasks } from "@/lib/data";

const statusOptions = [
  "All",
  "Todo",
  "In Progress",
  "Done",
];

export default function TaskList() {
  const [tasks] = useState(initialTasks);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesStatus =
      status === "All" || task.status === status;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">

      {/* Heading */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          All Tasks
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Manage and organize all your tasks.
        </p>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row">

        <div className="flex flex-1 items-center gap-3 rounded-xl bg-slate-50 px-4 py-3">
          <Search size={18} className="text-slate-400" />

          <input
            type="text"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-transparent text-sm outline-none"
          />
        </div>

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none"
        >
          {statusOptions.map((option) => (
            <option key={option} value={option}>
              {option === "All" ? "All Status" : option}
            </option>
          ))}
        </select>

      </div>

      {/* Task List */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">

        <div className="border-b border-slate-200 px-6 py-5">
          <h2 className="font-semibold text-slate-900">
            Task Overview
          </h2>

          <p className="mt-1 text-xs text-slate-400">
            {filteredTasks.length} tasks found
          </p>
        </div>

        <div className="divide-y divide-slate-100">

          {filteredTasks.length > 0 ? (
            filteredTasks.map((task) => (
              <div
                key={task.id}
                className="flex flex-col justify-between gap-4 px-6 py-5 transition hover:bg-slate-50 sm:flex-row sm:items-center"
              >

                <div className="space-y-2">
                  <h3 className="font-semibold text-slate-800">
                    {task.title}
                  </h3>

                  <p className="text-sm text-slate-500">
                    {task.description}
                  </p>

                  <p className="text-xs text-slate-400">
                    {task.category}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">

                  <span className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
                    task.priority === "High"
                      ? "bg-red-50 text-red-600"
                      : task.priority === "Medium"
                      ? "bg-amber-50 text-amber-600"
                      : "bg-green-50 text-green-600"
                  }`}>
                    {task.priority}
                  </span>

                  <span className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
                    task.status === "Done"
                      ? "bg-green-50 text-green-600"
                      : task.status === "In Progress"
                      ? "bg-blue-50 text-blue-600"
                      : "bg-slate-100 text-slate-600"
                  }`}>
                    {task.status}
                  </span>

                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <CalendarDays size={15} />
                    {task.dueDate}
                  </div>

                </div>

              </div>
            ))
          ) : (
            <div className="p-10 text-center text-sm text-slate-400">
              No tasks found.
            </div>
          )}

        </div>
      </div>

    </div>
  );
}