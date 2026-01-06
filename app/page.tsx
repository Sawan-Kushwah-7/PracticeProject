import FormComponent from "@/components/FormComponent";
import TodoListComponent from "@/components/TodoListComponent";
import Image from "next/image";


export default function Home() {
  return (
    <>
    <header>
      <h1 className="text-center font-bold text-2xl">Lets make TODO !!</h1>
    </header>
    <main>
      <FormComponent/>
      <TodoListComponent/>
    </main>
    

    
    </>
  );
}
