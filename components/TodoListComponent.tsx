import DeleteTodoButton from "./DeleteTodoButton";

type todo = {
  id: number;
  name: string;
  todo: string;
  isCompleted: boolean;
};

type Todos = todo[];

const TodoListComponent = async () => {
  const query = `query {
    todos {
      id
      name
      todo
      isCompleted
    }
  }`;

  const response = await fetch("http://localhost:3000/api/graphql", {
    cache: "no-store",
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query }),
  });

  const resJson = await response.json();
  const Todos: Todos = resJson.data?.todos || [];

 

  return (
    <div className="max-w-5xl mx-auto mt-10 px-4">
      <div className="bg-white shadow-lg rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b">
          <h2 className="text-xl font-semibold text-gray-800">
            Todo List
          </h2>
        </div>

        <table className="min-w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">
                Name
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">
                Todo
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">
                Status
              </th>
              <th className="px-6 py-3 text-right text-sm font-semibold text-gray-600">
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="divide-y">
            {Todos.map((todo) => (
              <tr key={todo.id} className="hover:bg-gray-50 transition">
                <td className="px-6 py-4 font-medium text-gray-800">
                  {todo.name}
                </td>
                <td className="px-6 py-4 text-gray-700">
                  {todo.todo}
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium
                      ${
                        todo.isCompleted
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                  >
                    {todo.isCompleted ? "Done" : "Not Done"}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                <DeleteTodoButton id={todo.id} />
                </td>
              </tr>
            ))}

            {Todos.length === 0 && (
              <tr>
                <td
                  colSpan={4}
                  className="text-center px-6 py-8 text-gray-500"
                >
                  No todos found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TodoListComponent;
