import React, { useState, useCallback, useEffect } from 'react';
import useCrud from '../hooks/useCrud';
import useForm from '../hooks/useForm';
import useModal from '../hooks/useModal';
import Modal from '../components/modal/Modal';

const AdminIngredients = () => {
  const {
    items: ingredients,
    fetchAll,
    createItem,
    updateItem,
    deleteItem,
    loading,
    error,
    clearError,
  } = useCrud('ingredient');
  const { isOpen, open, close } = useModal();
  const {
    values,
    errors,
    handleChange,
    setValues,
    validateAll,
    resetForm,
  } = useForm(
    { name: ''},
    {
      name: (v) => (!v.trim() ? 'Название ингридиента обязательно' : ''),
    }
  );
  const [editing, setEditing] = useState(null);

  const handleCreate = () => {
    setEditing(null);
    resetForm();
    open();
  };

  const handleEdit = (ingredient) => {
    setEditing(ingredient);
    setValues({ name: ingredient.name || '' });
    open();
  };

  const handleDelete = async (ingredient) => {
    if (window.confirm(`Удалить ингридиент "${ingredient.name}"?`)) {
      await deleteItem(ingredient.id_ingredients);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateAll()) return;

    const payload = {
      name: values.name.trim(),
    };

    if (editing) {
      await updateItem(editing.id_ingredients, payload);
      console.log(editing.id_ingredients);
      
    } else {
      await createItem(payload);
    }

    resetForm();
    close();
  };

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);
  
  console.log(ingredients);
  

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Ингредиентами
            </h1>
            <p className="text-gray-600">Управление ингредиентами блюд</p>
          </div>
          <button
            onClick={handleCreate}
            className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-200 shadow-lg hover:shadow-xl flex items-center space-x-2 w-full sm:w-auto justify-center"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4v16m8-8H4"
              />
            </svg>
            <span>Новый ингредиент</span>
          </button>
        </div>
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-2xl mb-6 flex justify-between items-center">
            <div className="flex items-center">
              <svg
                className="w-5 h-5 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span>{error}</span>
            </div>
            <button onClick={clearError} className="text-red-500 hover:text-red-700">
              ×
            </button>
          </div>
        )}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          {loading ? (
            <div className="flex justify-center items-center py-16">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
          ) : ingredients.length === 0 ? (
            <div className="text-center py-16">
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Ингредиентов пока нет
              </h3>
              <p className="text-gray-500 mb-6">
                Создайте первый ингредиент для ваших блюд
              </p>
              <button
                onClick={handleCreate}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-200"
              >
                Создать ингредиент
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200">
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Название
                    </th>
                    <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Действия
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {ingredients.map((ingredient) => (
                    <tr key={ingredient.id_ingredients} className="hover:bg-gray-50">
                      <td className="px-6 py-4 font-medium text-gray-900">
                        {ingredient.name}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button
                          onClick={() => handleEdit(ingredient)}
                          className="text-blue-600 hover:text-blue-800 p-2 rounded-lg hover:bg-blue-50"
                        >
                          ✎
                        </button>
                        <button
                          onClick={() => handleDelete(ingredient)}
                          className="text-red-600 hover:text-red-800 p-2 rounded-lg hover:bg-red-50"
                        >
                          🗑
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
        <Modal isOpen={isOpen} onClose={close}>
          <div className="max-w-md w-full p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              {editing ? 'Редактировать ингредиент' : 'Новый ингредиент'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Название ингредиента
                </label>
                <input
                  name="name"
                  value={values.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Например: лук"
                />
                {errors.name && (
                  <p className="text-sm text-red-500 mt-1">{errors.name}</p>
                )}
              </div>
              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={close}
                  className="px-6 py-3 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-xl"
                >
                  Отмена
                </button>
                <button
                  type="submit"
                  className="px-6 py-3 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-lg hover:shadow-xl"
                >
                  {editing ? 'Сохранить' : 'Создать'}
                </button>
              </div>
            </form>
          </div>
        </Modal>
      </div>
    </div>
  );
};

export default AdminIngredients;
