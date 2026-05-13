import React, { useState, useCallback, useEffect } from 'react';
import useCrud from '../hooks/useCrud';
import useForm from '../hooks/useForm';
import useModal from '../hooks/useModal';
import useFiles from '../hooks/useFiles';
import Modal from '../components/modal/Modal';

const AdminProducts = () => {
  const {
    items: deshes,
    fetchAll,
    createItem,
    updateItem,
    deleteItem,
    loading,
    error,
    clearError,
  } = useCrud('deshes');

  const { items: categories, fetchAll: fetchCategories } = useCrud('category');
  const { items: tags, fetchAll: fetchTags } = useCrud('tag');
  const { items: ingredients, fetchAll: fetchIngredients } = useCrud('ingredient');
  const { isOpen, open, close } = useModal();
   const {
    values,
    handleChange,
    setValues,
    resetForm,
  } = useForm(
    { 
      name: '',
      price: '',
      gram: '',
      percent: '',
      id_category: '',
      id_tag: '',
      description: '',
      nv: '',
      ingredients: []
    },
    {
      name: (v) => (!v.trim() ? 'Название блюда обязательно' : ''),
      price: (v) => (!v ? 'Укажите цену' : ''),
      gram: (v) => (!v ? 'Укажите вес' : '')
    }
  );


    const {
    files,
    previews,
    setPreviewsManually,
    handleChange: handleFileChange,
    removeFile,
    clearFiles,
  } = useFiles({
    multiple: false,
    uploadUrl: 'upload/image',
    autoUpload: true,
  });

  const [editing, setEditing] = useState(null);

  const handleCreate = () => {
    setEditing(null);
    resetForm();
    open();
  };

const handleEdit = (dish) => {
  setEditing(dish);

  setValues({
    name: dish.name || '',
    price: dish.price || '',
    gram: dish.gram || '',
    percent: dish.percent || '',
    id_category: dish.id_category || dish.category?.id_category || '',
    id_tag: dish.id_tag || dish.tag?.id_tag || '',
    description: dish.description || '',
    nv: dish.nv || '',
    ingredients: dish.compounds
      ? dish.compounds.map(c => c.ingredient?.id_ingredients)
      : []
  });

  clearFiles();

  if (dish.img) {
    const imgUrl = `${import.meta.env.VITE_API_URL_FILE || 'http://localhost:3001/static/'}${dish.img}`;
    setPreviewsManually([imgUrl]); 
  }

  open();
};

  const handleDelete = async (dish) => {
    if (window.confirm(`Удалить блюдо "${dish.name}"?`)) {
      await deleteItem(dish.id_dishes);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('name', values.name);
    formData.append('price', values.price);
    formData.append('gram', values.gram);
    formData.append('percent', values.percent || '');
    formData.append('id_category', values.id_category || '');
    formData.append('id_tag', values.id_tag || '');
    formData.append('description', values.description || '');
    formData.append('nv', values.nv || '');

    if (files.length > 0) {
      formData.append('img', files[0]); 
    }

    if (values.ingredients && values.ingredients.length > 0) {
      values.ingredients.forEach((id) => formData.append('ingredients[]', id));
    }

    const result = editing
      ? await updateItem(editing.id_dishes, formData)
      : await createItem(formData);

    if (result.success) {
      close();
      clearFiles(); 
    }
  };

  useEffect(() => {
    fetchAll();
    fetchCategories();
    fetchTags();
    fetchIngredients();
  }, [fetchAll, fetchCategories, fetchTags, fetchIngredients]);
  
  

  return (
    <div className="min-h-screen bg-gradient-to-br p-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Блюда</h1>
            <p className="text-gray-600">Управление блюдами</p>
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
            <span>Новое блюдо</span>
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
          ) : deshes.length === 0 ? (
            <div className="text-center py-16">
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Блюд пока нет
              </h3>
              <p className="text-gray-500 mb-6">Создайте первое блюдо</p>
              <button
                onClick={handleCreate}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-200"
              >
                Создать блюдо
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full table-fixed">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200">
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider w-[150px]">
                      Изображение
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider w-[120px]">
                      Название
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider w-[150px]">
                      Категория
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider w-[150px]">
                      Тег
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider w-[200px]">
                      Ингредиенты
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider w-[200px]">
                      Состав (БЖУ)
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider w-[250px]">
                      Описание
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider w-[100px]">
                      Вес (г)
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider w-[100px]">
                      Цена
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider w-[100px]" >
                      Скидка (%)
                    </th>
                    <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider w-[100px]">
                      Действия
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {deshes.map((deshe) => (
                    <tr key={deshe.id_deshes} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        {deshe.img ? (
                          <img
                            src={import.meta.env.VITE_API_URL_FILE + deshe.img}
                            alt={deshe.name}
                            className="w-30 h-30 rounded-lg object-cover border"
                          />
                        ) : (
                          <span className="text-gray-400 text-sm italic">нет фото</span>
                        )}
                      </td>
                      <td className="px-6 py-4 font-medium text-gray-900">{deshe.name}</td>
                      <td className="px-6 py-4 text-gray-800">{deshe.category?.name || '-'}</td>
                      <td className="px-6 py-4 text-gray-800">{deshe.tag?.name || '-'}</td>
                      <td className="px-6 py-4 text-gray-800">
                        {deshe.ingredients?.map((i) => i.name).join(', ') || '-'}
                      </td>
                      <td className="px-6 py-4 text-gray-800">{deshe.nv || '-'}</td>
                      <td className="px-6 py-4 text-gray-800 line-clamp-3">{deshe.description}</td>
                      <td className="px-6 py-4 text-gray-800">{deshe.gram}</td>
                      <td className="px-6 py-4 text-gray-800 font-semibold">{deshe.price} ₽</td>
                      <td className="px-6 py-4 text-gray-800">
                        {deshe.percent ? `${deshe.percent}%` : '-'}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button
                          onClick={() => handleEdit(deshe)}
                          className="text-blue-600 hover:text-blue-800 p-2 rounded-lg hover:bg-blue-50"
                        >
                          ✎
                        </button>
                        <button
                          onClick={() => handleDelete(deshe)}
                          className="text-red-600 hover:text-red-800 p-2 rounded-lg hover:bg-red-50 ml-2"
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
          <div className="max-w-md w-full h-full">
          <div className="overflow-y-auto max-h-[90vh] p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              {editing ? 'Редактировать блюдо' : 'Новое блюдо'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Категория блюда</label>
                <select
                  name="id_category"
                  value={values.id_category}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Не выбрано</option>
                  {categories.map((cat) => (
                    <option key={cat.id_category} value={cat.id_category}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Название блюда</label>
                <input
                  name="name"
                  value={values.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Например: Борщ"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Стоимость блюда</label>
                <input
                  name="price"
                  type="number"
                  value={values.price}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="100"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Описание блюда</label>
                <textarea
                  name="description"
                  value={values.description}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  placeholder="Введите подробное описание блюда..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Тег блюда</label>
                <select
                  name="id_tag"
                  value={values.id_tag}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Не выбрано</option>
                  {tags.map((tag) => (
                    <option key={tag.id_tag} value={tag.id_tag}>
                      {tag.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Ингредиенты</label>
                <select
                  name="ingredients"
                  multiple
                  value={values.ingredients}
                  onChange={(e) =>
                    setValues({
                      ...values,
                      ingredients: Array.from(e.target.selectedOptions, (opt) => opt.value),
                    })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent h-32"
                >
                  {ingredients.map((ing) => (
                    <option key={ing.id_ingredients} value={ing.id_ingredients}>
                      {ing.name}
                    </option>
                  ))}
                </select>
                <p className="text-xs text-gray-500 mt-1">
                  Удерживайте Ctrl/Cmd для выбора нескольких
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Состав (БЖУ)</label>
                <input
                  name="nv"
                  value={values.nv}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="6г белков, 10г жиров..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Вес блюда (г)</label>
                <input
                  name="gram"
                  type="number"
                  value={values.gram}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="250"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Скидка (%)</label>
                <input
                  type="number"
                  name="percent"
                  min="0"
                  max="100"
                  value={values.percent}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="0-100"
                />
              </div>
              <div className="border-2 border-dashed border-gray-300 rounded-xl p-4 text-center cursor-pointer hover:border-blue-400 transition-all duration-200">
                <label className="cursor-pointer text-gray-600">
                  <span className="block mb-2">📸 Загрузите изображение блюда</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>
                {previews.length > 0 ? (
                  <div className="relative inline-block">
                    <img
                      src={previews[0]}
                      alt="preview"
                      className="w-32 h-32 object-cover rounded-xl border"
                    />
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        removeFile(0);
                      }}
                      className="absolute top-1 right-1 bg-black/60 text-white rounded-full p-1 hover:bg-black transition"
                    >
                      ×
                    </button>
                  </div>
                ) : (
                  editing?.image && (
                    <div className="mt-4 flex justify-center">
                      <img
                        src={editing.image}
                        alt="current"
                        className="w-40 h-40 object-cover rounded-lg border"
                      />
                    </div>
                  )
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
          </div>
        </Modal>
      </div>
</div>

  );
};

export default AdminProducts;
