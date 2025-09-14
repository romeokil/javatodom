import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TodoCard } from './TodoCard';



export const TodoList= ({ 
  todos, 
  onView, 
  onEdit, 
  onDelete 
}) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
    >
      <AnimatePresence mode="popLayout">
        {todos.map((todo, index) => (
          <TodoCard
            key={todo.id}
            todo={todo}
            onView={onView}
            onEdit={onEdit}
            onDelete={onDelete}
            index={index}
          />
        ))}
      </AnimatePresence>
    </motion.div>
  );
};