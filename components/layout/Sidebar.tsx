"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    CheckSquare,
    Folder,
    Settings,
    ListTodo,
} from "lucide-react";

const menuItems = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "All Tasks",
    href: "/tasks",
    icon: CheckSquare,
  },
  {
    name: "Categories",
    href: "/categories",
    icon: Folder,
  },
  {
    name: "Settings",
    href: "/settings",
    icon: Settings,
  },
];

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="fixed left-0 top-0 z-40 flex h-screen w-64 flex-col border-r border-slate-200 bg-white px-5 py-7">

            {/* {LOGO} */}
            <div className="mb-10 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
                    <ListTodo size={22} />
                </div>

                <h1 className="text-xl font-bold text-slate-900">
                    TaskFlow
                </h1>
            </div>

            {/* {NAVIGATION} */}  
            <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
                Navigation
            </p>

            <nav className="flex flex-col gap-2">
               {menuItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href;

                    return (
                        <Link
                        key={item.name}
                        href={item.href}
                        className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                            isActive
                            ? "bg-blue-50 text-blue-600"
                            : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                        }`}
                    >
                        <Icon size={19} />
                        {item.name}
                        </Link>
                    );
                    })}
            </nav>

            {/* {FOOTER} */}
            <div className="mt-auto rounded-xl bg-slate-50 p-4">
                <p className="text-sm font-semibold text-slate-800">
                    Stay Productive!
                </p>

                <p className="mt-1 text-xs leading-relaxed text-slate-500">
                    Organize your tasks, manage your time, and achieve your goals with TaskFlow.
                </p>
            </div>

        </aside>
    );
}