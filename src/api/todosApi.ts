import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { type Todo } from '@/types/index';

const BASE_URL = import.meta.env.VITE_API_URL;

export const todosApi = createApi({
  reducerPath: 'todosApi',
  baseQuery: fetchBaseQuery({ baseUrl: BASE_URL }),
  tagTypes: ['Todos'], // para cache y refetch
  endpoints: (builder) => ({
    getTodos: builder.query<Todo[], void>({
      query: () => '/todos',
      providesTags: ['Todos'],
    }),

    getTodo: builder.query<Todo, string>({
      query: (id) =>  `/todos/${id}`,
      providesTags: ['Todos']
    }),

    addTodo: builder.mutation<Todo, Omit<Todo, 'id'>>({
      query: (newTodo) => ({
        url: '/todos',
        method: 'POST',
        body: newTodo,
      }),
      invalidatesTags: ['Todos'],
    }),

    toggleTodo: builder.mutation<void, string>({
      query: (id) => ({
        url: `/todos/toggle/${id}`,
        method: 'PATCH',
      }),
      invalidatesTags: ['Todos'],
    }),

    updateTodo: builder.mutation<Todo, Todo>({
      query: (todo) => ({
        url: `/todos/${todo.id}`,
        method: 'PATCH',
        body: todo,
      }),
      invalidatesTags: ['Todos'],
    }),

    deleteTodo: builder.mutation<void, string>({
      query: (id) => ({
        url: `/todos/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Todos'],
    }),
  }),
});

// Exporta los hooks automáticos generados por RTK Query
export const {
  useGetTodosQuery,
  useGetTodoQuery,
  useAddTodoMutation,
  useToggleTodoMutation,
  useUpdateTodoMutation,
  useDeleteTodoMutation,
} = todosApi;
