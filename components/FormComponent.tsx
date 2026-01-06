'use client'

type TodoFormData = {
  name: string;
  todo: string;
  isCompleted: boolean;
};

type GraphQLResponse<T> = {
  data?: T;
  errors?: Array<{ message: string }>;
};

type AddTodoResponse = {
  addTodo: {
    name: string;
    todo: string;
    isCompleted: boolean;
  };
};

const FormComponent = () => {
    const handleSubmit = async(e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget
        const formData = new FormData(form);
        const entries = Object.fromEntries(formData) as Record<string, string>;
        const data: TodoFormData = {
            name: entries.name || "",
            todo: entries.todo || "",
            isCompleted: formData.has("isCompleted"),
        };
        const query = `mutation addTodo($name: String, $todo: String!, $isCompleted: Boolean!) {
         addTodo(name: $name, todo: $todo, isCompleted: $isCompleted) {
            name
            todo
            isCompleted
          }
        }`;

        const response = await fetch("http://localhost:3000/api/graphql",{
            method:"POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ query, variables: { name: data.name, todo: data.todo , isCompleted : data.isCompleted} })
        })
        const json: GraphQLResponse<AddTodoResponse> = await response.json();
        if(response.ok && !json.errors){
            alert("Todo added successfully");
        }else{
            alert(`Failed to add todo: ${json.errors?.[0]?.message || "Unknown error"}`);
        }
        form.reset();
    }
    return (
        <form className="max-w-sm mx-auto" onSubmit={handleSubmit}>
            <div className="mb-5">
                <label htmlFor="name" className="block mb-2.5 text-sm font-medium text-heading">Your name</label>
                <input type="text" id="name" name="name" className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="name" required />
            </div>
            <div className="mb-5">
                <label htmlFor="todo" className="block mb-2.5 text-sm font-medium text-heading">Your todo</label>
                <input type="text" id="todo" name="todo" className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="Learn something" required />
            </div>
            <label htmlFor="isCompleted" className="flex items-center mb-5">
                <input id="isCompleted" name="isCompleted" type="checkbox" value="" className="w-4 h-4 border border-default-medium rounded-xs bg-neutral-secondary-medium focus:ring-2 focus:ring-brand-soft" />
                <p className="ms-2 text-sm font-medium text-heading select-none">Check if completed</p>
            </label>
            <button type="submit" className="text-white font-bold bg-blue-500 box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs  leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none">Add Todo</button>
        </form>

    )
}

export default FormComponent
