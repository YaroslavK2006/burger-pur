import React, { useState, useEffect } from 'react';
import useCrud from '../hooks/useCrud';
import useModal from '../hooks/useModal';
import useFiles from '../hooks/useFiles';
import Modal from '../components/modal/Modal';

const FILE_URL = import.meta.env.VITE_API_URL_FILE || 'http://localhost:3001/static/';

const AdminSlides = () => {
  const { items: slides, fetchAll, createItem, updateItem, deleteItem, loading, error, clearError } = useCrud('slidesImg');
  const { isOpen, open, close } = useModal();
  const { files, previews, setPreviewsManually, handleChange, removeFile, clearFiles } = useFiles({ multiple: false, autoUpload: true });
  const [editing, setEditing] = useState(null);

  useEffect(() => { fetchAll(); }, [fetchAll]);

  const handleOpenModal = (slide = null) => {
    setEditing(slide);
    clearFiles();
    if (slide?.img) setPreviewsManually([`${FILE_URL}${slide.img}`]);
    open();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    if (files[0]) formData.append('img', files[0]);

    const res = editing ? await updateItem(editing.id_slide, formData) : await createItem(formData);
    if (res.success) { close(); clearFiles(); }
  };

  const ActionBtn = ({ onClick, color, icon }) => (
    <button onClick={onClick} className={`text-${color}-600 hover:text-${color}-800 p-2 rounded-lg hover:bg-${color}-50 ml-2`}>
      {icon}
    </button>
  );

  return (
    <div className="min-h-screen p-6 max-w-6xl mx-auto">
      <header className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Фото слайдера</h1>
          <p className="text-gray-600">Управление слайдами</p>
        </div>
        <button onClick={() => handleOpenModal()} className="bg-blue-600 text-white px-6 py-3 rounded-xl shadow-lg flex items-center gap-2">
          <span>+ Новый слайд</span>
        </button>
      </header>

      {error && (
        <div className="bg-red-50 text-red-700 p-4 rounded-2xl mb-6 flex justify-between">
          <span>{error}</span>
          <button onClick={clearError}>×</button>
        </div>
      )}

      <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">
        {loading ? (
          <div className="py-16 text-center animate-pulse text-blue-600">Загрузка...</div>
        ) : (
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-4 text-left">Изображение</th>
                <th className="px-6 py-4 text-right">Действия</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {slides.map((s) => (
                <tr key={s.id_slide} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <img src={`${FILE_URL}${s.img}`} className="w-40 h-24 rounded-lg object-cover border" alt="" />
                  </td>
                  <td className="px-6 py-4 text-right">
                    <ActionBtn onClick={() => handleOpenModal(s)} color="blue" icon="✎" />
                    <ActionBtn onClick={() => window.confirm('Удалить?') && deleteItem(s.id_slide)} color="red" icon="🗑" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <Modal isOpen={isOpen} onClose={close}>
        <form onSubmit={handleSubmit} className="p-6 max-w-md w-full">
          <h2 className="text-xl font-bold mb-4">{editing ? 'Изменить' : 'Создать'} слайд</h2>
          <div className="border-2 border-dashed rounded-xl p-4 text-center">
            <label className="cursor-pointer block">
              <span className="text-gray-500">📸 Нажмите для загрузки</span>
              <input type="file" accept="image/*" onChange={handleChange} className="hidden" />
            </label>
            {previews[0] && (
              <div className="relative mt-4 inline-block">
                <img src={previews[0]} className="w-32 h-32 object-cover rounded-xl" alt="preview" />
                <button type="button" onClick={() => removeFile(0)} className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6">×</button>
              </div>
            )}
          </div>
          <div className="flex justify-end gap-3 mt-6">
            <button type="button" onClick={close} className="px-4 py-2 bg-gray-100 rounded-lg">Отмена</button>
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow-md">Сохранить</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default AdminSlides;