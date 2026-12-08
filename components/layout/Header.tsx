
import { Bell, Search } from "lucide-react";

export default function Header() {
  return (
    <header className="flex h-20 items-center justify-between border-b border-slate-200 bg-white px-8">

      {/* Search */}
      <div className="flex w-72 items-center gap-3 rounded-xl bg-slate-50 px-4 py-2.5">
        <Search size={18} className="text-slate-400" />

        <input
          type="text"
          placeholder="Search anything..."
          className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
        />
      </div>

      {/* User Profile */}
      <div className="flex items-center gap-5">

        <button
          type="button"
          aria-label="Notifications"
          className="relative text-slate-500 hover:text-blue-600"
        >
          <Bell size={21} />

          <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-blue-600 ring-2 ring-white" />
        </button>

        <div className="flex items-center gap-3 border-l border-slate-200 pl-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-600">
            H
          </div>

          <div>
            <p className="text-sm font-semibold text-slate-800">
              Haidar
            </p>

            <p className="text-xs text-slate-400">
              Member
            </p>
          </div>
        </div>

      </div>
    </header>
  );
}
