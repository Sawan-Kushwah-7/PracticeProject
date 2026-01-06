"use client"

type DeleteTodoButtonProps = {
  id: number;
};

 const handleDelete = async (id: number) => {
    const mutation = `
      mutation {
        deleteTodo(id: ${id})
      }
    `;

    await fetch("http://localhost:3000/api/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query: mutation }),
    });

    // Refresh page data
    window.location.reload();
  };

const DeleteTodoButton = ({ id }: DeleteTodoButtonProps) => {
  return (
    <div>
      <button
        onClick={() => handleDelete(id)}
        className="bg-red-500 hover:bg-red-600 text-white text-sm px-4 py-2 rounded-lg transition"
      >
        Delete
      </button>
    </div>
  )
}

export default DeleteTodoButton
