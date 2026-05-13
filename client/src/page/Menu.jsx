import React, { useMemo, useState } from 'react'
import Header from '../sections/header/Header'
import Slider from '../components/slider/Slider'
import Category from '../sections/category/Category'
import Productions from '../sections/productions/Productions'
import useCrud from '../hooks/useCrud'

const Menu = () => {
  const {items: deshes} = useCrud('deshes');
  const {items: image} = useCrud('slidesImg');
  const [selectedCategory, setSelectedCategory] = useState(null);

    const filteredDishes = useMemo(() => {
        if (selectedCategory === null) return deshes;

        return deshes.filter(
            (dish) => dish.category?.id_category === selectedCategory
        );
    }, [selectedCategory, deshes]);

    
    
  return (
    <>
      <Header title={"Наше меню"}/>
           <Slider>
              <div className="slide">
                <div className="slide__info">
                  <h2 className="slide-title title">
                      -50% 
                  </h2>
                  <p className="slide-dest desc">
                      На все бургеры
                  </p>
                  <p className="slide-dest desc">
                      Только сегодня!
                  </p>
                </div>
                <img src="img/slide-burger.png" alt="" className="slide_burger"/>
                <img src="img/slide-cheese.png" alt="" className="slide_chess"/>
                <img src="img/slide-like.svg" alt="" className="slide_like"/>
                <img src="img/slide-fire.svg" alt="" className="slide-fire"/>
              </div>
              <div className="slide">
                <div className="slide__info">
                  <h2 className="slide-title title">
                      -50% 
                  </h2>
                  <p className="slide-dest desc">
                      На все бургеры
                  </p>
                  <p className="slide-dest desc">
                      Только сегодня!
                  </p>
                </div>
                <img src="img/slide-burger.png" alt="" className="slide_burger"/>
                <img src="img/slide-cheese.png" alt="" className="slide_chess"/>
                <img src="img/slide-like.svg" alt="" className="slide_like"/>
                <img src="img/slide-fire.svg" alt="" className="slide-fire"/>
              </div>
            </Slider>
            <Category onSelect={setSelectedCategory}/>
            <Productions data={filteredDishes} category={selectedCategory} />
    </>
  )
}

export default Menu
