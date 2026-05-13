import React, { useState, useEffect } from 'react';
import useCart from '../hooks/useCart';
import useForm from '../hooks/useForm';
import { useAuth } from '../context/AuthorizationContext';
import { $authHost, $host } from '../http/handlerApi';
import useCrud from '../hooks/useCrud';
import { Link } from 'react-router-dom';
import { POLITICK_ROUTE } from '../router/path';
import { useNotification } from '../context/NotificationContext';

const Cart = () => {
  const { cart, cartCount, cartTotal, updateQuantity, removeFromCart, clearCart } = useCart();
  const { isAuthenticated, customer, updateCustomer, user: authUser } = useAuth();
  const { items: user } = useCrud('user/user');
  const { showNotification } = useNotification(); 

  const [orderSuccess, setOrderSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const getResolvedData = () => {
    const isSpecialUser = isAuthenticated && authUser?.role === 2;
    const source = isSpecialUser ? { ...authUser, ...user } : (customer || {});

    return {
      name: source.name || '',
      phone: source.phone || '',
      email: source.email || '',
      address: source.address || '',
      comment: ''
    };
  };

  const { values, errors, handleChange, validateAll, setValues } = useForm(getResolvedData(), {
    address: (v) => !v ? 'Адрес обязателен' : null,
    name: (v) => !v ? 'Имя обязательно' : null,
    phone: (v) => !v ? 'Телефон обязателен' : null,
  });

  useEffect(() => {
    setValues(getResolvedData());
  }, [isAuthenticated, authUser, user, customer]);

  const handleCheckout = async () => {
    if (cart.length === 0) {
      showNotification('Ваша корзина пуста', 'error');
      return;
    }

    if (!validateAll()) {
      showNotification('Пожалуйста, заполните обязательные поля', 'error');
      return;
    }

    setLoading(true);

    try {
      const basePayload = {
        orders: cart.map(item => ({
          id_dishes: item.id_dishes,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          total: item.price * item.quantity
        })),
        comment: values.comment
      };

      const isAuth = isAuthenticated && authUser;
      const api = isAuth ? $authHost : $host;
      
      const payload = isAuth 
        ? { ...basePayload, id_user: authUser.id } 
        : { ...basePayload, customer_data: { ...values, email: values.email || null } };

      const { data } = await api.post('/orders', payload);

      if (data) {
        setOrderSuccess(true);
        clearCart(); 
        showNotification('Заказ успешно создан!', 'success');
        if (!isAuth) updateCustomer(values);
      }
    } catch (error) {
      const msg = error.response?.data?.message || error.message || 'Ошибка при оформлении заказа';
      showNotification(msg, 'error'); 
    } finally {
      setLoading(false);
    }
  };

  // ... остальная часть рендера без изменений (с условием orderSuccess)
  if (orderSuccess) {
    return (
      <section className="cart">
        <div className="cart__content">
            <div className="order-success" style={{height: "100vh"}}>
              <h2 className="title title_md">Заказ успешно оформлен!</h2>
              <p className="desc desc_md">Спасибо за ваш заказ. Мы свяжемся с вами в ближайшее время.</p>
              <button 
                className="button button_primary"
                onClick={() => setOrderSuccess(false)}
              >
                Вернуться к покупкам
              </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="cart">
      <h2 className="title title_md">Оформление заказа</h2>
      <div className="cart__content">
        <div className="cart__cards">
          {cart.length === 0 ? (
            <div className="empty-cart">
              <p className="desc desc_md">Корзина пуста</p>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id_dishes} className="production__card">
                <img src={import.meta.env.VITE_API_URL_FILE + item?.img} className="production__img" alt={item.name}/>
                <div className="production-card__info">
                  <h3 className="title title_sm">{item.name}</h3>
                  <p className="desc desc_sm desc_gray">{item.description || "Описание товара"}</p>
                  <div className="production-card__container_count">
                    <button className="desc desc_md desc_black button-quantity" onClick={() => updateQuantity(item.id_dishes, item.quantity + 1)}>+</button>
                    <p className="desc desc_md desc_black quantity">{item.quantity}</p>
                    <button className="desc desc_md desc_black button-quantity" onClick={() => updateQuantity(item.id_dishes, item.quantity - 1)} disabled={item.quantity <= 1}>-</button>
                    <button className="button button_red button_cercle" onClick={() => removeFromCart(item.id_dishes)}>x</button>
                  </div>
                  <p className="desc desc_md desc_black price">{(item.price * item.quantity).toFixed(2)}₽</p>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="cart-profile__card">
          <img src={isAuthenticated && authUser?.role === 2 ? `${import.meta.env.VITE_API_URL_FILE}${user?.img}` :"img/profile.jpg"} alt="Profile"/>
          <div className="profile-card__info">
            <div className="profile-card__header">
              <h2 className="title">
                {isAuthenticated && authUser?.role === 2 
                  ? (user?.name || authUser?.name || user?.email || authUser?.email) 
                  : (values.name || 'Гость')
                }
              </h2>
            </div>
            
            <div className="cart-profile-card__inputs"> 
              <span>
                <p className="title title_sm">Имя *</p>
                <div className="cart-profile__input desc desc_sm">
                  <input type="text" name="name" placeholder="Введите ваше имя" value={values.name} onChange={handleChange} disabled={isAuthenticated && authUser?.role === 2} />
                </div>
                {errors.name && <p className="error-text">{errors.name}</p>}
              </span>
              <span>
                <p className="title title_sm">Телефон *</p>
                <div className="cart-profile__input desc desc_sm">
                  <input type="tel" name="phone" placeholder="+7 (999) 999-99-99" value={values.phone} onChange={handleChange} disabled={isAuthenticated && authUser?.role === 2} />
                </div>
                {errors.phone && <p className="error-text">{errors.phone}</p>}
              </span>
              <span>
                <p className="title title_sm">Email</p>
                <div className="cart-profile__input desc desc_sm">
                  <input type="email" name="email" placeholder="email@example.com" value={values.email} onChange={handleChange} disabled={isAuthenticated && authUser?.role === 2} />
                </div>
              </span>
              <span>
                <p className="title title_sm">Адрес доставки *</p>
                <div className="cart-profile__input desc desc_sm">
                  <textarea name="address" placeholder="Введите адрес доставки" value={values.address} onChange={handleChange}></textarea>
                </div>
                {errors.address && <p className="error-text">{errors.address}</p>}
              </span>
              <span>
                <p className="title title_sm">Комментарий к заказу</p>
                <div className="cart-profile__input desc desc_sm">
                  <textarea name="comment" placeholder="Дополнительные пожелания" value={values.comment} onChange={handleChange}></textarea>
                </div>
              </span>
              <span>
                <p className="desc title_sm">Количество товаров</p>
                <div className="count"><p className="title title_md">{cartCount}</p></div>
                <p className="desc desc_sm">Сумма: {cartTotal}₽</p>
              </span>
            </div>

            <button className="button button_purple" onClick={() => {
              setValues(getResolvedData());
              showNotification('Данные формы сброшены', 'info');
            }}>Очистить форму</button>
            
            {cart.length > 0 && (
              <button className="button button_primary" style={{marginTop: '10px'}} onClick={handleCheckout} disabled={loading}>
                {loading ? 'Оформление...' : `Оформить заказ (${cartTotal}₽)`}
              </button>
            )}
            <p className="desc desc_sm" style={{textAlign: "center"}}> 
              Нажимая кнопку "Оформить заказ", вы соглашаетесь с <Link to={POLITICK_ROUTE}>политикой обработки данных</Link>
            </p>
          </div>   
        </div>
      </div>
    </section>
  );
};

export default Cart;