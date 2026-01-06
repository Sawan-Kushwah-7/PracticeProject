import { NextResponse } from "next/server";
import { buildSchema, graphql } from "graphql";
import { readTodos, writeTodos } from "../todos/todoData.js";

const schema = buildSchema(`
  type Todo {
    id: ID!
    name: String!
    todo: String!
    isCompleted: Boolean!
  }

  type Query { 
    todos: [Todo!]!
  }

  type Mutation {
    addTodo(name: String, todo: String! , isCompleted:Boolean!): Todo!
    deleteTodo(id:ID!): Boolean!
  }
`);

const root = {
  todos: () => {
    return readTodos();
  },
  addTodo: ({ name, todo , isCompleted}) => {
    const todos = readTodos();
    const newTodo = {
      id: Date.now(),
      name: name || "Anonymous",
      todo,
      isCompleted,
      createdAt: new Date().toISOString(),
    };
    todos.push(newTodo);
    writeTodos(todos);
    return newTodo;
  },
  deleteTodo:({id})=>{
    let todos = readTodos();
    const initialLength = todos.length;
    todos = todos.filter((todo) => todo.id !== Number(id));
    writeTodos(todos);
    return todos.length < initialLength;
  }
};

export async function POST(request) {
  try {
    const { query, variables } = await request.json();
    const result = await graphql({ schema, source: query, rootValue: root, variableValues: variables });
    return NextResponse.json(result, { status: 200 });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
