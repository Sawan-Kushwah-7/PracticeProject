import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "todos.json");

const defaultTodos = [
  { id: 1, name: "Sawan", todo: "Learn TypeScript", isCompleted: false },
  { id: 2, name: "Aman", todo: "Build Todo App", isCompleted: true },
];

export function readTodos() {
  try {
    if (fs.existsSync(filePath)) {
      const data = fs.readFileSync(filePath, "utf-8");
      return JSON.parse(data);
    }
    return defaultTodos;
  } catch (error) {
    console.error("Error reading todos:", error);
    return defaultTodos;
  }
}

export function writeTodos(todos) {
  try {
    fs.writeFileSync(filePath, JSON.stringify(todos, null, 2), "utf-8");
  } catch (error) {
    console.error("Error writing todos:", error);
  }
}