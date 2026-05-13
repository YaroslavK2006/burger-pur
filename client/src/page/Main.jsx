import Header from '../sections/header/Header'
import Slider from '../components/slider/Slider'
import Productions from '../sections/productions/Productions'
import useCrud from '../hooks/useCrud'
import Banner from '../components/banner/Banner'

const Main = () => {
  const {items: image} = useCrud('slidesImg');
  return (
    <>
      <Header title={"Главная страница"}/>
           <Banner/>
            <section className="welcom">
                <div className="welcom__content">
                    <h2 className="title title_lg">
                        Бургерпур
                    </h2>
                    <div className="welcom__container">
                        <div className="welcom__img">
                            <img src="/img/restoran.png" alt="Бургеры Бургерпур"/>
                        </div>
                        <p className="desc desc_md" style={{lineHeight:"1.5"}}>
                             «Бургерпур» — это сочные бургеры, ароматная пицца, свежие салаты, 
                            сладкие пончики и напитки на любой вкус. Мы работаем в двух форматах: 
                            уютная точка, где вы можете пообедать или провести вечер, и быстрая 
                            доставка по городу. Постоянно улучшая рецепты и сервис, мы делаем ваш 
                            выбор в пользу «Бургерпур» — выбором вкусной и честной еды без компромиссов.
                        </p>
                    </div>
                </div>
            </section>
            <Slider image={image}/>
            <Productions title={"Наше меню"}  />
    </>
  )
}

export default Main
