import { NextRequest, NextResponse } from "next/server";
import { readTodos, writeTodos } from "./todoData.js";

export async function GET(request) {
  try {
    const todos = readTodos();
    return NextResponse.json(todos, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch todos" },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    
    if (!body.todo) {
      return NextResponse.json(
        { error: "todo is required" },
        { status: 400 }
      );
    }
    
    const todos = readTodos();
    const newTodo = {
      id: Date.now(),
      todo: body.todo,
      isCompleted: false,
      name: body.name || "Anonymous",
      createdAt: new Date().toISOString(),
    };

    todos.push(newTodo);
    writeTodos(todos);

    return NextResponse.json(newTodo, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create todo" },
      { status: 500 }
    );
  }
}