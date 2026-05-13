import React, { useState, useEffect } from 'react';
import useCrud from '../hooks/useCrud';
import useModal from '../hooks/useModal';
import useFiles from '../hooks/useFiles';
import Modal from '../components/modal/Modal';
import { useNotification } from '../context/NotificationContext';

const AdminBanner = () => {
  const { 
    items: banners, 
    fetchAll, 
    updateItem, 
    loading, 
    error, 
    clearError 
  } = useCrud('banner'); // Используем эндпоинт banner
  
  const { isOpen, open, close } = useModal();
  const { showNotification } = useNotification();
  const [editing, setEditing] = useState(null);

  const {
    files,
    previews,
    setPreviewsManually,
    handleChange: handleFileChange,
    removeFile,
    clearFiles,
  } = useFiles({
    multiple: false,
    autoUpload: true,
  });

  // Загружаем данные при монтировании
  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const handleEdit = (banner) => {
    setEditing(banner);
    clearFiles();

    if (banner.img) {
      const imgUrl = `${import.meta.env.VITE_API_URL_FILE || 'http://localhost:3001/static/'}${banner.img}`;
      setPreviewsManually([imgUrl]);
    }
    open();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (files.length === 0) {
      showNotification('Выберите новое изображение', 'info');
      return;
    }

    const formData = new FormData();
    formData.append('img', files[0]);

    const result = await updateItem(editing.id_banner, formData);

    if (result.success) {
      showNotification('Баннер успешно обновлен', 'success');
      close();
      clearFiles();
      fetchAll(); // Обновляем данные в списке
    } else {
      showNotification('Ошибка при обновлении', 'error');
    }
  };

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Главный баннер</h1>
          <p className="text-gray-600">Управление основным рекламным баннером сайта</p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-2xl mb-6 flex justify-between items-center">
            <span>{error}</span>
            <button onClick={clearError} className="text-red-500">×</button>
          </div>
        )}

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden p-6">
          {loading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
          ) : banners.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              Баннер не найден в базе данных.
            </div>
          ) : (
            <div className="space-y-6">
              <div className="relative group">
                <p className="text-sm font-semibold text-gray-500 uppercase mb-3">Текущее изображение:</p>
                {banners[0].img ? (
                  <img
                    src={import.meta.env.VITE_API_URL_FILE + banners[0].img}
                    alt="Current Banner"
                    className="w-full h-[400px] object-cover rounded-2xl border shadow-inner"
                  />
                ) : (
                  <div className="w-full h-[200px] bg-gray-100 rounded-2xl flex items-center justify-center italic text-gray-400">
                    Изображение отсутствует
                  </div>
                )}
              </div>

              <div className="flex justify-end">
                <button
                  onClick={() => handleEdit(banners[0])}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-medium transition-all shadow-md flex items-center"
                >
                  <span className="mr-2">✎</span> Заменить баннер
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Модальное окно редактирования */}
        <Modal isOpen={isOpen} onClose={close}>
          <div className="max-w-md w-full p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Обновить баннер</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="border-2 border-dashed border-gray-300 rounded-2xl p-6 text-center cursor-pointer hover:border-blue-400 transition-all">
                <label className="cursor-pointer">
                  <span className="block text-gray-600 mb-4">Выберите новый файл (JPG/PNG)</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  
                  {previews.length > 0 ? (
                    <div className="relative inline-block mt-2">
                      <img
                        src={previews[0]}
                        alt="preview"
                        className="w-full max-h-48 object-cover rounded-xl border shadow-md"
                      />
                      <button
                        type="button"
                        onClick={(e) => { e.stopPropagation(); removeFile(0); }}
                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center shadow-lg"
                      >
                        ×
                      </button>
                    </div>
                  ) : (
                    <div className="py-8 bg-gray-50 rounded-xl text-4xl">🖼</div>
                  )}
                </label>
              </div>

              <div className="flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={close}
                  className="px-6 py-3 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors"
                >
                  Отмена
                </button>
                <button
                  type="submit"
                  className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-lg transition-transform active:scale-95"
                >
                  Сохранить изменения
                </button>
              </div>
            </form>
          </div>
        </Modal>
      </div>
    </div>
  );
};

export default AdminBanner;