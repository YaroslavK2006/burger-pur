import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import useForm from '../../hooks/useForm';
import { useAuth } from '../../context/AuthorizationContext';

const Registration = ({ setRegistr, onClose }) => {
  const { register, isLoading, customer } = useAuth();
  const navigate = useNavigate();
  const [serverError, setServerError] = useState('');

  const validators = {
    name: (value) => {
      if (!value.trim()) return 'Имя обязательно для заполнения';
      if (value.length < 2) return 'Имя должно содержать минимум 2 символа';
      return '';
    },
    phone: (value) => {
      if (!value.trim()) return 'Номер телефона обязателен';
      if (!/^[\d\s\-\+\(\)]+$/.test(value)) return 'Введите корректный номер телефона';
      return '';
    },
    city: (value) => !value.trim() ? 'Город обязателен для заполнения' : '',
    email: (value) => {
      if (!value.trim()) return 'Email обязателен для заполнения';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Введите корректный email';
      return '';
    },
    password: (value) => {
      if (!value.trim()) return 'Пароль обязателен для заполнения';
      if (value.length < 6) return 'Пароль должен содержать минимум 6 символов';
      return '';
    },
    confirmPassword: (value) => !value.trim() ? 'Подтверждение пароля обязательно' : '',
    agree: (value) => !value ? 'Вы должны принять политику конфиденциальности' : ''
  };

  const initialValues = {
    name: customer?.name || '',
    phone: customer?.phone || '',
    city: '',
    email: customer?.email || '',
    password: '',
    confirmPassword: '',
    agree: false
  };

  const {
    values: formData,
    errors,
    handleChange,
    validateAll,
    setErrors,
    setValues,
  } = useForm(initialValues, validators);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');

    if (!validateAll()) return;

    if (formData.password !== formData.confirmPassword) {
      setErrors(prev => ({ ...prev, confirmPassword: 'Пароли не совпадают' }));
      return;
    }

    try {
      const result = await register({
        name: formData.name,
        phone: formData.phone,
        city: formData.city,
        email: formData.email,
        password: formData.password
      });

      if (result.success) {
        if (onClose) onClose();
        navigate('/');
      } else {
        setServerError(result.error || 'Ошибка регистрации');
      }
    } catch (error) {
      setServerError('Произошла ошибка при регистрации');
    }
  };

  const hasErrors = Object.values(errors).some(error => error !== '');
  
  return (
    <div className='modal-form'>
      <div className="modal__img">
        <img src="/img/registration.png" alt="Регистрация" />
      </div>
      
      <div className="modal__form">
        <h2 className="title title_lg">
          Регистрация
          {customer?.name && (
            <span style={{ fontSize: '12px', color: 'gray', display: 'block', fontWeight: '400' }}>
              Данные подтянуты из ваших контактов
            </span>
          )}
        </h2>

        {serverError && <div className="error-message">{serverError}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input 
              type="text" name="name" className="form-input" placeholder="Имя"
              value={formData.name} onChange={handleChange} disabled={isLoading}
            />
            {errors.name && <div className="error-message">{errors.name}</div>}
          </div>

          <div className="form-group">
            <input 
              type="tel" name="phone" className="form-input" placeholder="Номер телефона"
              value={formData.phone} onChange={handleChange} disabled={isLoading}
            />
            {errors.phone && <div className="error-message">{errors.phone}</div>}
          </div>

          <div className="form-group">
            <input 
              type="text" name="city" className="form-input" placeholder="Город проживания"
              value={formData.city} onChange={handleChange} disabled={isLoading}
            />
            {errors.city && <div className="error-message">{errors.city}</div>}
          </div>

          <div className="form-group">
            <input 
              type="email" name="email" className="form-input" placeholder="Почта"
              value={formData.email} onChange={handleChange} disabled={isLoading}
            />
            {errors.email && <div className="error-message">{errors.email}</div>}
          </div>

          <div className="form-group">
            <input 
              type="password" name="password" className="form-input" placeholder="Пароль"
              value={formData.password} onChange={handleChange} disabled={isLoading}
            />
            {errors.password && <div className="error-message">{errors.password}</div>}
          </div>

          <div className="form-group">
            <input 
              type="password" name="confirmPassword" className="form-input" placeholder="Повторите пароль"
              value={formData.confirmPassword} onChange={handleChange} disabled={isLoading}
            />
            {errors.confirmPassword && <div className="error-message">{errors.confirmPassword}</div>}
          </div>

          <div className="form-group checkbox-group" style={{ margin: '15px 0' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <input
                type="checkbox"
                name="agree"
                checked={formData.agree || false}
                onChange={(e) => setValues(prev => ({ ...prev, agree: e.target.checked }))}
              />
              <span className="desc desc_sm">
                Я принимаю <a href="/politick" target="_blank" className="link-button">политику конфиденциальности</a>
              </span>
            </label>
            {errors.agree && <div className="error-message">{errors.agree}</div>}
          </div>
          
          <button 
            type="submit" 
            className="button button-primary"
            disabled={isLoading || hasErrors || !formData.agree}
          >
            {isLoading ? 'Регистрация...' : 'Зарегистрироваться'}
          </button>
          
          <p className='desc desc_purple'>
            Уже есть аккаунт?{' '}
            <button 
              type="button"
              onClick={() => setRegistr(false)} 
              className="link-button"
              disabled={isLoading}
            >
              Войдите
            </button>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Registration;