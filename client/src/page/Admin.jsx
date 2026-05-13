import React from "react";
import { Link } from "react-router-dom";
import {
  ADMIN_ROUTE,
  ADMIN_PRODUCT_ROUTE,
  ADMIN_CATEGORY_ROUTE,
  ADMIN_TAG_ROUTE,
  ADMIN_INGREDIENTS_ROUTE,
  ADMIN_SLIDE_IMG_ROUTE,
  MAIN_ROUTE,
  ADMIN_ORDERS_ROUTE,
} from "../router/path";

const cards = [
  {
    title: "Заказы",
    img: "/img/site.svg",
    link: ADMIN_ORDERS_ROUTE,
  },
  {
    title: "Блюда",
    img: "/img/menu.svg",
    link: ADMIN_PRODUCT_ROUTE,
  },
  {
    title: "Категории",
    img: "/img/category.svg",
    link: ADMIN_CATEGORY_ROUTE,
  },
  {
    title: "Теги",
    img: "/img/tag.svg",
    link: ADMIN_TAG_ROUTE,
  },
  {
    title: "Ингредиенты",
    img: "/img/ingredients.svg",
    link: ADMIN_INGREDIENTS_ROUTE,
  },
  {
    title: "Слайды",
    img: "/img/slides.svg",
    link: ADMIN_SLIDE_IMG_ROUTE,
  },
  {
    title: "На сайт",
    img: "/img/home.svg",
    link: MAIN_ROUTE,
  },
];

const Admin = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Админ панель</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((card) => (
          <Link
            key={card.link}
            to={card.link}
            className="group p-6 rounded-2xl bg-white shadow-md hover:shadow-xl transition-all border border-gray-100 flex flex-col items-center text-center cursor-pointer"
          >
            <img
              src={card.img}
              alt={card.title}
              className="w-14 h-14 mb-4 opacity-80 group-hover:opacity-100 transition"
            />
            <h3 className="text-lg font-semibold text-gray-800 group-hover:text-blue-600 transition">
              {card.title}
            </h3>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Admin;
