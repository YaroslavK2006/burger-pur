import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Modal from "../../components/modal/Modal";
import Authorization from "../authorization/Authorization";
import Registration from "../registration/Registration";
import { useAuth } from "../../context/AuthorizationContext";
import useModal from "../../hooks/useModal";

import {
  MAIN_ROUTE,
  MENU_ROUTE,
  PROFILE_ROUTE,
  ADMIN_ROUTE,
  ADMIN_PRODUCT_ROUTE,
  ADMIN_CATEGORY_ROUTE,
  ADMIN_TAG_ROUTE,
  ADMIN_INGREDIENTS_ROUTE,
  ADMIN_SLIDE_IMG_ROUTE,
  ADMIN_ORDERS_ROUTE,
  ADMIN_BANNER_ROUTE,
  CART_ROUTE,
} from "../../router/path";

const Sidebar = ({ data }) => {
  const { isOpen, open, close } = useModal();
  const [regist, setRegist] = useState(false);
  const { logout, isAdmin, isUser, isGuest, user } = useAuth();
  const location = useLocation();
  const [showSidebar, setShowSidebar] = useState(false);

  // Закрываем сайдбар при смене маршрута
  useEffect(() => {
    setShowSidebar(false);
  }, [location.pathname]);

  // Универсальный обработчик клика для действий (вход/выход)
  const handleAction = (callback) => {
    setShowSidebar(false);
    if (callback) callback();
  };

  const toggleSidebar = () => {
    setShowSidebar((prev) => !prev);
  };

  const isActiveLink = (path) => location.pathname === path;
  const isActiveAdminLink = (path) => (path === ADMIN_ROUTE ? location.pathname === ADMIN_ROUTE : location.pathname.startsWith(path));

  // Компонент ссылки, который сам закрывает сайдбар
  const SidebarLink = ({ to, children }) => (
    <Link to={to} onClick={() => setShowSidebar(false)}>
      {children}
    </Link>
  );

  const renderAdminSidebar = () => (
    <>
      <img className="header__logo" src="/img/header_logo.svg" alt="" />
      <div className="sidebar__avatar">
        {/* Закрываем сайдбар при логауте */}
        <div className="sidebar-avatar__img" onClick={() => handleAction(() => logout())}>
          <img src="/img/login.svg" alt="avatar" />
        </div>
        <h4 className="title title_sm title_center">
          Выйти
          <br />
          из админ панели
        </h4>
      </div>

      <ul className="sidebar__list">
        <li className={`sidebar-list__item desc desc_sm ${isActiveAdminLink(ADMIN_ROUTE) ? "sidebar-list__item_active" : ""}`}>
          <SidebarLink to={ADMIN_ROUTE}>
            <div className="sidebar-item__icon">
              <img src="/img/home.svg" alt="" />
            </div>
            Админ панель
          </SidebarLink>
        </li>

        <li className={`sidebar-list__item desc desc_sm ${isActiveAdminLink(ADMIN_PRODUCT_ROUTE) ? "sidebar-list__item_active" : ""}`}>
          <SidebarLink to={ADMIN_PRODUCT_ROUTE}>
            <div className="sidebar-item__icon">
              <img src="/img/menu.svg" alt="" />
            </div>
            Блюда
          </SidebarLink>
        </li>

        <li className={`sidebar-list__item desc desc_sm ${isActiveAdminLink(ADMIN_CATEGORY_ROUTE) ? "sidebar-list__item_active" : ""}`}>
          <SidebarLink to={ADMIN_CATEGORY_ROUTE}>
            <div className="sidebar-item__icon">
              <img src="/img/category.svg" alt="" />
            </div>
            Категории
          </SidebarLink>
        </li>

        <li className={`sidebar-list__item desc desc_sm ${isActiveAdminLink(ADMIN_TAG_ROUTE) ? "sidebar-list__item_active" : ""}`}>
          <SidebarLink to={ADMIN_TAG_ROUTE}>
            <div className="sidebar-item__icon">
              <img src="/img/tag.svg" alt="" />
            </div>
            Теги
          </SidebarLink>
        </li>

        <li className={`sidebar-list__item desc desc_sm ${isActiveAdminLink(ADMIN_INGREDIENTS_ROUTE) ? "sidebar-list__item_active" : ""}`}>
          <SidebarLink to={ADMIN_INGREDIENTS_ROUTE}>
            <div className="sidebar-item__icon">
              <img src="/img/ingredients.svg" alt="" />
            </div>
            Ингредиенты
          </SidebarLink>
        </li>

        <li className={`sidebar-list__item desc desc_sm ${isActiveAdminLink(ADMIN_SLIDE_IMG_ROUTE) ? "sidebar-list__item_active" : ""}`}>
          <SidebarLink to={ADMIN_SLIDE_IMG_ROUTE}>
            <div className="sidebar-item__icon">
              <img src="/img/slides.svg" alt="" />
            </div>
            Слайды
          </SidebarLink>
        </li>

        <li className={`sidebar-list__item desc desc_sm ${isActiveAdminLink(ADMIN_ORDERS_ROUTE) ? "sidebar-list__item_active" : ""}`}>
          <SidebarLink to={ADMIN_ORDERS_ROUTE}>
            <div className="sidebar-item__icon">
              <img src="/img/site.svg" alt="" />
            </div>
            Заказы
          </SidebarLink>
        </li>
        <li className={`sidebar-list__item desc desc_sm ${isActiveAdminLink(ADMIN_BANNER_ROUTE) ? "sidebar-list__item_active" : ""}`}>
          <SidebarLink to={ADMIN_BANNER_ROUTE}>
            <div className="sidebar-item__icon">
              <img src="/img/slides.svg" alt="" />
            </div>
            Баннер
          </SidebarLink>
        </li>
      </ul>
    </>
  );

  const renderUserSidebar = () => (
    <>
      <img className="header__logo" src="/img/header_logo.svg" alt="" />
      <div className="sidebar__avatar">
        <div className="sidebar-avatar__img">
          <img src={data?.img ? `${import.meta.env.VITE_API_URL_FILE}${data.img}` : "/img/profile.jpg"} alt="avatar" />
        </div>
        <h4 className="title title_sm">{data?.name}</h4>
      </div>

      <ul className="sidebar__list">
        <li className={`sidebar-list__item desc desc_sm ${isActiveLink(MAIN_ROUTE) ? "sidebar-list__item_active" : ""}`}>
          <SidebarLink to={MAIN_ROUTE}>
            <div className="sidebar-item__icon">
              <img src="/img/home.svg" alt="" />
            </div>
            Главная
          </SidebarLink>
        </li>

        <li className={`sidebar-list__item desc desc_sm ${isActiveLink(MENU_ROUTE) ? "sidebar-list__item_active" : ""}`}>
          <SidebarLink to={MENU_ROUTE}>
            <div className="sidebar-item__icon">
              <img src="/img/menu.svg" alt="" />
            </div>
            Меню
          </SidebarLink>
        </li>

        <li className={`sidebar-list__item desc desc_sm ${isActiveLink(CART_ROUTE) ? "sidebar-list__item_active" : ""}`}>
          <SidebarLink to={CART_ROUTE}>
            <div className="sidebar-item__icon">
              <img src="./img/cartNav.svg" alt="" />
            </div>
            Корзина
          </SidebarLink>
        </li>

        <li className={`sidebar-list__item desc desc_sm ${isActiveLink(PROFILE_ROUTE) ? "sidebar-list__item_active" : ""}`}>
          <SidebarLink to={PROFILE_ROUTE}>
            <div className="sidebar-item__icon">
              <img src="/img/profile.svg" alt="" />
            </div>
            Мой профиль
          </SidebarLink>
        </li>
      </ul>
    </>
  );

  const renderGuestSidebar = () => (
    <>
      <img className="header__logo" src="/img/header_logo.svg" alt="" />
      <div className="sidebar__avatar">
        {/* Закрываем сайдбар при открытии модалки входа */}
        <div className="sidebar-avatar__img" onClick={() => handleAction(() => open())}>
          <img src="/img/login.svg" alt="avatar" />
        </div>
        <h4 className="title title_sm title_center">
          Войти
          <br />в профиль
        </h4>
      </div>

      <Modal isOpen={isOpen} onClose={close}>
        {regist ? <Registration onClose={close} setRegistr={setRegist} /> : <Authorization onClose={close} setRegistr={setRegist} />}
      </Modal>

      <ul className="sidebar__list">
        <li className={`sidebar-list__item desc desc_sm ${isActiveLink(MAIN_ROUTE) ? "sidebar-list__item_active" : ""}`}>
          <SidebarLink to={MAIN_ROUTE}>
            <div className="sidebar-item__icon">
              <img src="/img/home.svg" alt="" />
            </div>
            Главная
          </SidebarLink>
        </li>

        <li className={`sidebar-list__item desc desc_sm ${isActiveLink(MENU_ROUTE) ? "sidebar-list__item_active" : ""}`}>
          <SidebarLink to={MENU_ROUTE}>
            <div className="sidebar-item__icon">
              <img src="/img/menu.svg" alt="" />
            </div>
            Меню
          </SidebarLink>
        </li>

        <li className={`sidebar-list__item desc desc_sm ${isActiveLink(CART_ROUTE) ? "sidebar-list__item_active" : ""}`}>
          <SidebarLink to={CART_ROUTE}>
            <div className="sidebar-item__icon">
              <img src="./img/cartNav.svg" alt="" />
            </div>
            Корзина
          </SidebarLink>
        </li>
      </ul>
    </>
  );

  return (
    <>
      <button className="burger" onClick={toggleSidebar}>
        <img src="/img/burger.svg" alt="menu" />
      </button>

      <nav className={`sidebar ${showSidebar ? "sidebar_open" : ""}`}>
        {isAdmin ? renderAdminSidebar() : isUser ? renderUserSidebar() : renderGuestSidebar()}

        {(isUser || !isAdmin) && (
          <div className="sidebare__delivery">
            <img src="/img/delivery.svg" alt="Доставка" />
          </div>
        )}
      </nav>
    </>
  );
};

export default Sidebar;
