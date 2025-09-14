import { useState, useEffect } from 'react';
import { todoApi } from '../utils/api';

export const useTodos = () => {
  const [todos, setTodos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refresh, setRefresh] = useState(false);
   useEffect(() => {
    fetchTodos();
  }, [refresh]);

  // Fetch all todos
  const fetchTodos = async () => {
    try {
      setLoading(true);
      setError(null);
      const fetchedTodos = await todoApi.getAllTodos();
      setTodos(fetchedTodos);
    } catch (err) {
      setError('Failed to fetch todos. Please check your backend connection.');
      console.error('Error fetching todos:', err);
    } finally {
      setLoading(false);
    }
  };

  // Create new todo
  const createTodo = async (todoData)=> {
    try {
      const newTodo = await todoApi.createTodo(todoData);
      setTodos(prev => [newTodo, ...prev]);
      setRefresh(prev=>!prev);
      // fetchTodos();
      return true;
    } catch (err) {
      console.error('Error creating todo:', err);
      return false;
    }
  };

  // Update existing todo
  const updateTodo = async (id, todoData) => {
    try {
      const updatedTodo = await todoApi.updateTodo(id, todoData);
      setTodos(prev => prev.map(todo => 
        todo._id === id ? updatedTodo : todo
      ));
      setRefresh(prev=>!prev);
      // fetchTodos();
      return true;
    } catch (err) {
      console.error('Error updating todo:', err);
      return false;
    }
  };

  // Delete todo
  const deleteTodo = async (id: string): Promise<boolean> => {
    try {
      await todoApi.deleteTodo(id);
      setTodos(prev => prev.filter(todo => todo.id !== id));
      // fetchTodos();
      setRefresh(prev=>!prev);
      return true;
    } catch (err) {
      console.error('Error deleting todo:', err);
      return false;
    }
  };

 

  return {
    todos,
    loading,
    error,
    createTodo,
    updateTodo,
    deleteTodo,
    refetchTodos: fetchTodos,
  };
};