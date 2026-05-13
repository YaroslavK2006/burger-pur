import React, { useState } from 'react';
import { useAuth } from '../context/AuthorizationContext';
import useCrud from '../hooks/useCrud';
import useForm from '../hooks/useForm';
import useFiles from '../hooks/useFiles';
import useModal from '../hooks/useModal';
import Modal from '../components/modal/Modal';
import { $authHost } from '../http/handlerApi';
import Header from '../sections/header/Header';
import { useNotification } from '../context/NotificationContext'; 

const Profile = () => {
  const { logout, user: authUser, updateUser } = useAuth();
  const { items: user, updateItem, fetchAll } = useCrud("user/user");
  const { isOpen, open, close } = useModal();
  const { showNotification } = useNotification();
  const [editingUser, setEditingUser] = useState(null);
  const [saveLoading, setSaveLoading] = useState(false);

  const {
    values,
    errors,
    handleChange,
    setValues,
    validateAll,
    resetForm,
  } = useForm(
    {
      name: '',
      email: '',
      phone: '',
      city: '',
    },
    {
      name: (v) => (!v?.trim() ? 'Имя обязательно' : ''),
      email: (v) => (!v?.trim() ? 'Email обязателен' : ''),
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
    autoUpload: true,
  });

  const handleEdit = () => {
    setEditingUser(user);
    setValues({
      name: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || '',
      city: user?.city || '',
    });
    clearFiles();
    if (user?.img) {
      const avatarUrl = `${import.meta.env.VITE_API_URL_FILE || 'http://localhost:3001/static/'}${user.img}`;
      setPreviewsManually([avatarUrl]);
    }
    open();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateAll()) {
      showNotification('Пожалуйста, заполните обязательные поля', 'error'); 
      return;
    }

    setSaveLoading(true);

    try {
      const formData = new FormData();
      formData.append('name', values.name);
      formData.append('email', values.email);
      formData.append('phone', values.phone || '');
      formData.append('city', values.city || '');

      if (files.length > 0) {
        formData.append('img', files[0]);
      }

      const response = await $authHost.put('user/', formData);

      if (response.status === 200 || response.status === 201) {
        await fetchAll();
        
        if (updateUser) {
          await updateUser({
            name: values.name,
            email: values.email,
            phone: values.phone,
            city: values.city,
          });
        }

        showNotification('Профиль успешно обновлен', 'success');
        
        close();
        clearFiles();
        setEditingUser(null);
        
        setTimeout(() => {
          window.location.reload();
        }, 800); 
        
        return;
      }

      showNotification('Ошибка при сохранении', 'error');
    } 
    catch (error) {
      console.error('Update error:', error);
      showNotification(error.response?.data?.message || 'Ошибка при сохранении', 'error');
    } finally {
      setSaveLoading(false);
    }
  };

  const handleCloseModal = () => {
    close();
    clearFiles();
    setEditingUser(null);
    resetForm();
  };

  const handleLogout = () => {
    logout();
    showNotification('Вы вышли из системы', 'info');
  };

  const displayUser = user || authUser;
  const currentAvatar = previews[0] || (displayUser?.img ? `${import.meta.env.VITE_API_URL_FILE}${displayUser.img}` : "img/profile.jpg");
  const handleDelete = async () => {
    const confirmed = window.confirm(
      "Вы уверены, что хотите удалить аккаунт? Это действие необратимо."
    );

    if (!confirmed) return;

    try {
      const response = await $authHost.delete('user/');

      if (response.status === 200) {
        showNotification('Аккаунт успешно удален', 'success');
        
        setTimeout(() => {
          logout(); 
        }, 1000);
      }
    } catch (error) {
      console.error('Delete error:', error);
      showNotification(
        error.response?.data?.message || 'Ошибка при удалении аккаунта', 
        'error'
      );
    }
  };

  return (
    <>
      <Header title={"Профиль"}/>
      <section className="profile">
        <div className="profile__content">
          <div className="profile__card">
            <div className="profile-avatar">
              <img src={currentAvatar} alt="Profile" className="profile-avatar__img" />
            </div>
            <div className="profile-card__info">
              <div className="profile-card__inputs">
                <div className="profile-card__input desc desc_sm">{displayUser?.name || 'Не указано'}</div>
                <div className="profile-card__input desc desc_sm">{displayUser?.phone || 'Не указан'}</div>
                <div className="profile-card__input desc desc_sm">{displayUser?.email || 'Не указан'}</div>
                <div className="profile-card__input desc desc_sm">Город: {displayUser?.city || 'Не указан'}</div>
                <div className="profile-card__input desc desc_sm">
                  Дата регистрации: {displayUser?.createdAt ? displayUser.createdAt.slice(0, 10).replace(/-/g, '.') : 'Не указана'}
                </div>
              </div>
              <div className="profile-actions">
                <button className="button button_purpule" onClick={handleEdit}>Изменить</button>
                <button className="button button_gray" onClick={handleLogout} style={{ marginLeft: '10px' }}>
                  Выйти
                </button>
                <button 
                  onClick={handleDelete} 
                  className="link link_red"
                  style={{background: 'none', border: 'none', cursor: 'pointer', display: 'block'}}
                >
                  Удалить аккаунт
                </button>
              </div>
            </div>
          </div>
        </div>

        <Modal isOpen={isOpen} onClose={handleCloseModal}>
           <div className="max-w-md w-full p-6">
             <h2 className="text-xl font-bold text-gray-900 mb-4">Редактировать профиль</h2>
             <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex flex-col items-center mb-4">
                  <div className="relative">
                    <img src={currentAvatar} alt="Avatar" className="w-24 h-24 rounded-full object-cover border-2 border-gray-200" />
                    <label className="absolute bottom-0 right-0 bg-blue-600 text-white p-2 rounded-full cursor-pointer hover:bg-blue-700 transition">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
                    </label>
                  </div>
                </div>
                <input name="name" value={values.name} onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 rounded-xl" placeholder="Имя" />
                <input name="email" type="email" value={values.email} onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 rounded-xl" placeholder="Email" />
                <input name="phone" type="tel" value={values.phone} onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 rounded-xl" placeholder="Телефон" />
                <input name="city" value={values.city} onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 rounded-xl" placeholder="Город" />
                
                <div className="flex justify-end space-x-3 pt-4">
                  <button type="button" onClick={handleCloseModal} className="px-6 py-3 bg-gray-100 rounded-xl">Отмена</button>
                  <button type="submit" disabled={saveLoading} className="px-6 py-3 bg-blue-600 text-white rounded-xl">
                    {saveLoading ? 'Сохранение...' : 'Сохранить'}
                  </button>
                </div>
             </form>
           </div>
        </Modal>
      </section>
    </>
  );
};

export default Profile;