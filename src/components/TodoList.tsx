import { TodoItem } from './TodoItem';
import { useGetTodosQuery } from '@/api/todosApi';

export const TodoList = () => {
  const { data: todos = [], isLoading, isError } = useGetTodosQuery();
 

  return (
    <ul className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5'>
      {todos.length === 0 ? (
        <p className="text-gray-500">No hay tareas aún.</p>
      ) : (
        <>
          {isLoading && <p>Cargando...</p>}
          {isError && <p className='text-red-500'>{}</p>}
          {
            todos.map((todo) => <TodoItem key={todo.id} todo={todo} />)
          }
        </>
      )}
    </ul>
  );
};
