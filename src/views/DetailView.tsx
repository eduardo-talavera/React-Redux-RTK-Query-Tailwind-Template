import { useParams } from "react-router-dom";
import { useGetTodoQuery } from "@/api/todosApi";


export const DetailView = () => {
  const { id } = useParams<{ id: string }>();
  const { data: todo, isLoading, isError } = useGetTodoQuery(id!);

  if (isLoading) return <p>Cargando todo...</p>;
  if (isError) return <p>Error al cargar el todo</p>;
  if (!todo) return <p>No se encontró el todo</p>;
 

  return (
    <div>
    <h1 className="text-2xl font-bold">Titulo: 
      <span className="ml-3 font-medium">{ todo.title }</span>
    </h1>
    <p className="text-md mt-2 font-bold">Descripción: 
      <span className="text-slate-500 font-medium ml-3">
        { todo.description }
      </span>
    </p>
    <p className="mt-5 text-md font-bold">
     Estatus: 
     <span 
      className={
        `font medium ml-3 ${todo.completed 
          ? 'text-green-500' : 'text-amber-500'}`}>
      {
        todo.completed 
          ? 'Completada'
          : 'Pendiente'
      }
     </span>
    </p>
  </div>
  )
}
