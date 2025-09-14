import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Moon, Sun, ListTodo, AlertCircle } from 'lucide-react';
import { TodoList } from './components/TodoList';
import { TodoForm } from './components/TodoForm';
import { Modal } from './components/Modal';
import { Toast } from './components/Toast';
import { EmptyState } from './components/EmptyState';
import { LoadingSkeleton } from './components/LoadingSkeleton';
import { ConfirmDialog } from './components/ConfirmDialog';
import { useTodos } from './hooks/useTodos';

function App() {
  // Dark mode state
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // Modal states
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [selectedTodo, setSelectedTodo] = useState(null);
  const [todoToDelete, setTodoToDelete] = useState(null);

  // Toast state
  const [toast, setToast] = useState({
    message: '',
    type: 'success',
    visible: false,
  });

  // Loading state for forms
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Custom hook for todo operations
  const { todos, loading, error, createTodo, updateTodo, deleteTodo } = useTodos();

  // Apply dark mode
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
  }, [darkMode]);

  // Toast helper
  const showToast = (message, type) => {
    setToast({ message, type, visible: true });
  };

  const hideToast = () => {
    setToast(prev => ({ ...prev, visible: false }));
  };

  // Handlers
  const handleCreateTodo = async (data) => {
    setIsSubmitting(true);
    const success = await createTodo(data);
    setIsSubmitting(false);
    
    if (success) {
      showToast('Todo created successfully!', 'success');
      return true;
    } else {
      showToast('Failed to create todo. Please try again.', 'error');
      return false;
    }
  };

  const handleUpdateTodo = async (data) =>{
    if (!selectedTodo) return false;
    
    setIsSubmitting(true);
    const success = await updateTodo(selectedTodo.id, data);
    setIsSubmitting(false);
    
    if (success) {
      showToast('Todo updated successfully!', 'success');
      return true;
    } else {
      showToast('Failed to update todo. Please try again.', 'error');
      return false;
    }
  };

  const handleDeleteTodo = async (id) => {
    const success = await deleteTodo(id);
    
    if (success) {
      showToast('Todo deleted successfully!', 'success');
    } else {
      showToast('Failed to delete todo. Please try again.', 'error');
    }
  };

  const handleViewTodo = (todo) => {
    setSelectedTodo(todo);
    setShowViewModal(true);
  };

  const handleEditTodo = (todo) => {
    setSelectedTodo(todo);
    setShowEditModal(true);
  };

  const handleDeleteClick = (id) => {
    setTodoToDelete(id);
    setShowDeleteConfirm(true);
  };

  const confirmDelete = () => {
    if (todoToDelete) {
      handleDeleteTodo(todoToDelete);
      setTodoToDelete(null);
    }
  };

  // Render loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
        <div className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded-lg w-48 mb-4 animate-pulse"></div>
            <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-64 animate-pulse"></div>
          </div>
          <LoadingSkeleton />
        </div>
      </div>
    );
  }

  // Render error state
  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center px-4 transition-colors">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-md"
        >
          <div className="w-16 h-16 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-8 h-8 text-red-600 dark:text-red-400" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            Connection Error
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            {error}
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-500">
            Make sure your Spring Boot backend is running on <code className="bg-gray-100 dark:bg-gray-800 px-1 rounded">http://localhost:8080</code>
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8"
        >
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center">
              <ListTodo className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                Todo App
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Organize your tasks efficiently
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            {/* Dark mode toggle */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setDarkMode(!darkMode)}
              className="p-3 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:shadow-md transition-all"
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </motion.button>
            
            {/* Add todo button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowCreateModal(true)}
              className="flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-medium rounded-xl shadow-sm hover:shadow-md transition-all"
            >
              <Plus className="w-5 h-5 mr-2" />
              Add Todo
            </motion.button>
          </div>
        </motion.header>

        {/* Main Content */}
        <motion.main
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {todos.length === 0 ? (
            <EmptyState onCreateClick={() => setShowCreateModal(true)} />
          ) : (
            <>
              <div className="mb-6">
                <p className="text-gray-600 dark:text-gray-400">
                  {todos.length} todo{todos.length !== 1 ? 's' : ''} total
                </p>
              </div>
              <TodoList
                todos={todos}
                onView={handleViewTodo}
                onEdit={handleEditTodo}
                onDelete={handleDeleteClick}
              />
            </>
          )}
        </motion.main>

        {/* Create Todo Modal */}
        <Modal
          isOpen={showCreateModal}
          onClose={() => setShowCreateModal(false)}
          title="Create New Todo"
        >
          <TodoForm
            mode="create"
            onSubmit={handleCreateTodo}
            onCancel={() => setShowCreateModal(false)}
            isLoading={isSubmitting}
          />
        </Modal>

        {/* Edit Todo Modal */}
        <Modal
          isOpen={showEditModal}
          onClose={() => setShowEditModal(false)}
          title="Edit Todo"
        >
          {selectedTodo && (
            <TodoForm
              mode="edit"
              todo={selectedTodo}
              onSubmit={handleUpdateTodo}
              onCancel={() => setShowEditModal(false)}
              isLoading={isSubmitting}
            />
          )}
        </Modal>

        {/* View Todo Modal */}
        <Modal
          isOpen={showViewModal}
          onClose={() => setShowViewModal(false)}
          title="Todo Details"
          size="lg"
        >
          {selectedTodo && (
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  {selectedTodo.title}
                </h3>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap">
                  {selectedTodo.description}
                </p>
              </div>
              
              {selectedTodo.createdAt && (
                <div className="pt-4 border-t border-gray-100 dark:border-gray-700">
                  <p className="text-sm text-gray-500 dark:text-gray-500">
                    Created: {new Date(selectedTodo.createdAt).toLocaleDateString()} at{' '}
                    {new Date(selectedTodo.createdAt).toLocaleTimeString()}
                  </p>
                </div>
              )}
              
              <div className="flex space-x-3 pt-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setShowViewModal(false);
                    handleEditTodo(selectedTodo);
                  }}
                  className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
                >
                  Edit Todo
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowViewModal(false)}
                  className="px-6 py-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 font-medium rounded-lg transition-colors"
                >
                  Close
                </motion.button>
              </div>
            </div>
          )}
        </Modal>

        {/* Delete Confirmation Dialog */}
        <ConfirmDialog
          isOpen={showDeleteConfirm}
          onClose={() => setShowDeleteConfirm(false)}
          onConfirm={confirmDelete}
          title="Delete Todo"
          message="Are you sure you want to delete this todo? This action cannot be undone."
          confirmText="Delete"
          cancelText="Cancel"
        />

        {/* Toast Notifications */}
        <Toast
          message={toast.message}
          type={toast.type}
          isVisible={toast.visible}
          onClose={hideToast}
        />
      </div>
    </div>
  );
}

export default App;