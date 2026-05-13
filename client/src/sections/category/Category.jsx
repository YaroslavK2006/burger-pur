import React, { useState } from 'react'
import useCrud from '../../hooks/useCrud';

const Category = ({ onSelect, isShow=true }) => {

    const { items: category } = useCrud('category');

    const categoryImg = {
        "Бургеры": "/img/burger-icon.png",
        "Питцца": "/img/pizza-icon.png",
        "Салаты": "/img/salad-icon.png",
        "Пончики": "/img/donut-icon.png",
        "Напитки": "/img/drinks-icon.png",
    };

    const [active, setActive] = useState(null); 

    const handleClick = (catId) => {
        setActive(catId);
        onSelect(catId); 
    };

    return (
        <section className="category" style={!isShow ? {display: "none"}: {}}>
            <div className="category__content">
                <div
                    className={`category-content__item ${active === null ? "category-item_active" : ""}`}
                    onClick={() => handleClick(null)}
                >
                    <img src="/img/all-icon.png" alt="all" />
                    <span className="desc desc_md">Все</span>
                </div>

                {category.map(cat => (
                    <div
                        key={cat.id_category}
                        className={`category-content__item ${active === cat.id_category ? "category-item_active" : ""}`}
                        onClick={() => handleClick(cat.id_category)}
                    >
                        <img src={categoryImg[cat.name]} alt={cat.name} />
                        <span className="desc desc_md">{cat.name}</span>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Category;
