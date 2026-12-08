
import { Task } from "./types";

export const initialTasks: Task[] = [
  {
    id: 1,
    title: "Create Landing Page",
    description: "Build a responsive landing page using Next.js.",
    status: "In Progress",
    priority: "High",
    dueDate: "2026-12-10",
    category: "Development",
  },
  {
    id: 2,
    title: "Design Dashboard UI",
    description: "Create a modern dashboard interface.",
    status: "Done",
    priority: "Medium",
    dueDate: "2026-12-08",
    category: "Design",
  },
  {
    id: 3,
    title: "Learn TypeScript",
    description: "Understand interfaces, types, and props.",
    status: "Todo",
    priority: "High",
    dueDate: "2026-12-12",
    category: "Learning",
  },
  {
    id: 4,
    title: "Fix Responsive Layout",
    description: "Improve the mobile dashboard layout.",
    status: "In Progress",
    priority: "Low",
    dueDate: "2026-12-15",
    category: "Development",
  },
  {
    id: 5,
    title: "Prepare Project Documentation",
    description: "Write documentation for TaskFlow.",
    status: "Todo",
    priority: "Medium",
    dueDate: "2026-12-17",
    category: "Documentation",
  },
];