import React from 'react';
import { useAuth } from '../../context/AuthorizationContext';
import { useNavigate } from 'react-router-dom';
import useForm from '../../hooks/useForm';
import { useNotification } from '../../context/NotificationContext'; 

const Authorization = ({ setRegistr, onClose }) => {
  const { login, isLoading } = useAuth();
  const navigate = useNavigate();
  const { showNotification } = useNotification(); 

  const {
    values: formData,
    errors,
    handleChange,
    validateAll
  } = useForm({
    email: '',
    password: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateAll()) {
      showNotification('Пожалуйста, заполните поля корректно', 'error');
      return;
    }

    try {
      const result = await login({
        email: formData.email,
        password: formData.password
      });

      if (result.success) {
        showNotification(`Добро пожаловать, ${result.user?.name || 'пользователь'}!`, 'success');
        
        if (onClose) onClose();
        setTimeout(() => {
          if (result.user?.role === 1) {
            navigate('/admin');
          } else {
            navigate('/');
          }
          window.location.reload();
        }, 500);
      } else {

        showNotification(result.error || 'Неверный логин или пароль', 'error');
      }
    } catch (error) {
      showNotification('Произошла ошибка соединения с сервером', 'error');
      console.error('Authorization error:', error);
    }
  };

  const hasErrors = Object.values(errors).some(error => error !== '');

  return (
    <div className='modal-form'>
      <div className="modal__img">
        <img src="/img/auth.png" alt="Авторизация" />
      </div>
      
      <div className="modal__form">
        <h2 className="title title_lg">Авторизация</h2>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input 
              type="email" 
              name="email"
              className="form-input"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              disabled={isLoading}
            />
            {errors.email && (
              <div className="error-message">{errors.email}</div>
            )}
          </div>
          
          <div className="form-group">
            <input 
              type="password" 
              name="password"
              className="form-input"
              placeholder="Пароль"
              value={formData.password}
              onChange={handleChange}
              disabled={isLoading}
            />
            {errors.password && (
              <div className="error-message">{errors.password}</div>
            )}
          </div>
          
          <button 
            type="submit" 
            className="button button-primary"
            disabled={isLoading || hasErrors}
          >
            {isLoading ? 'Вход...' : 'Войти'}
          </button>
          
          <p className='desc desc_purple'>
            Нет аккаунта?{' '}
            <button 
              type="button"
              onClick={() => setRegistr(true)}
              className="link-button"
              disabled={isLoading}
            >
              Зарегистрируйтесь
            </button>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Authorization;