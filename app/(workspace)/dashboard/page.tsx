
import {
  ListTodo,
  Clock,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

const stats = [
  {
    title: "Total Tasks",
    value: "24",
    description: "All your tasks",
    icon: ListTodo,
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "In Progress",
    value: "08",
    description: "Currently working",
    icon: Clock,
    color: "bg-amber-50 text-amber-600",
  },
  {
    title: "Completed",
    value: "12",
    description: "Successfully finished",
    icon: CheckCircle2,
    color: "bg-green-50 text-green-600",
  },
  {
    title: "Pending",
    value: "04",
    description: "Waiting to start",
    icon: AlertCircle,
    color: "bg-purple-50 text-purple-600",
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">

      {/* Page Heading */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Dashboard
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Welcome back! Here is your task overview.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">
                    {stat.title}
                  </p>

                  <h2 className="mt-3 text-3xl font-bold text-slate-900">
                    {stat.value}
                  </h2>
                </div>

                <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.color}`}>
                  <Icon size={23} />
                </div>
              </div>

              <p className="mt-4 text-xs text-slate-400">
                {stat.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* Empty Recent Tasks */}
      <div className="rounded-2xl border border-slate-200 bg-white p-8">
        <h2 className="text-lg font-semibold text-slate-900">
          Recent Tasks
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          Your recent activities will appear here.
        </p>
      </div>

    </div>
  );
}