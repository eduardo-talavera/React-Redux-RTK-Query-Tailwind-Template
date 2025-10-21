import type { Todo } from "@/types/index";
import { useNavigate } from "react-router-dom";
import { useToggleTodoMutation } from "@/api/todosApi";
import { useDeleteTodoMutation } from "@/api/todosApi";

interface Props {
  todo: Todo;
}

export const TodoItem = ({ todo }: Props) => {
  const [deleteTodo] = useDeleteTodoMutation();
  const [toggleTodo] = useToggleTodoMutation();
  const navigate = useNavigate();

  return (
    <li className="bg-white p-5 rounded shadow-md">
      <span
        className={`mr-5 cursor-pointer ${
          todo.completed ? "line-through text-gray-400" : ""
        }`}
        onClick={() => navigate(`/${todo.id}`)}
      >
        {todo.title}
      </span>
      <div className="mt-5">
        <button
          className="cursor-pointer text-slate-500"
          onClick={() => toggleTodo(todo.id)}
        >
          {todo.completed ? "Desmarcar" : "Completar"}
        </button>
        <button
          onClick={() => deleteTodo(todo.id)}
          className="text-red-500 hover:text-red-700 cursor-pointer ml-5"
        >
          Eliminar
        </button>
      </div>
    </li>
  );
};
