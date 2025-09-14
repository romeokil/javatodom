import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Save, X } from 'lucide-react';

export const TodoForm = ({ 
  todo, 
  onSubmit, 
  onCancel, 
  isLoading = false,
  mode 
}) => {
  const [formData, setFormData] = useState({
    title: todo?.title || '',
    description: todo?.description || '',
  });
  const [errors, setErrors] = useState<{[key: string]: string}>({});

  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};
    
    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }
    
    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    const success = await onSubmit(formData);
    if (success) {
      onCancel(); // Close form on success
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      {/* Title Input */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Title *
        </label>
        <input
          type="text"
          value={formData.title}
          onChange={(e) => handleInputChange('title', e.target.value)}
          className={`
            w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all
            ${errors.title 
              ? 'border-red-500 bg-red-50/50 dark:bg-red-900/10' 
              : 'border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700'
            }
            text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400
          `}
          placeholder="Enter todo title..."
          disabled={isLoading}
        />
        {errors.title && (
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-red-600 dark:text-red-400 text-sm mt-1"
          >
            {errors.title}
          </motion.p>
        )}
      </div>

      {/* Description Input */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Description *
        </label>
        <textarea
          value={formData.description}
          onChange={(e) => handleInputChange('description', e.target.value)}
          rows={4}
          className={`
            w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all resize-none
            ${errors.description 
              ? 'border-red-500 bg-red-50/50 dark:bg-red-900/10' 
              : 'border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700'
            }
            text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400
          `}
          placeholder="Enter todo description..."
          disabled={isLoading}
        />
        {errors.description && (
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-red-600 dark:text-red-400 text-sm mt-1"
          >
            {errors.description}
          </motion.p>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex space-x-3 pt-4">
        <motion.button
          type="submit"
          disabled={isLoading}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex-1 flex items-center justify-center px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:from-blue-400 disabled:to-blue-400 text-white font-medium rounded-lg shadow-sm transition-all duration-200"
        >
          <Save className="w-4 h-4 mr-2" />
          {isLoading ? 'Saving...' : (mode === 'create' ? 'Create Todo' : 'Save Changes')}
        </motion.button>
        
        <motion.button
          type="button"
          onClick={onCancel}
          disabled={isLoading}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex items-center justify-center px-6 py-3 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 font-medium rounded-lg transition-all duration-200"
        >
          <X className="w-4 h-4 mr-2" />
          Cancel
        </motion.button>
      </div>
    </motion.form>
  );
};