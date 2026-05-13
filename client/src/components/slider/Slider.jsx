import useCrud from '../../hooks/useCrud';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/autoplay';

const Slider = () => {
  const { items: slideImg } = useCrud('slidesImg');

  return (
    <>
        <section className="sliders_img">
          <div className="sliders-img__content">
            <Swiper
              modules={[Navigation, Pagination, Autoplay]}
              spaceBetween={15}
              slidesPerView={1}
              navigation
              pagination={{ clickable: true }}
              autoplay={{ delay: 3000 }}
              breakpoints={{
                640: { slidesPerView: 2 },
                1024: { slidesPerView: 3 },
                1280: { slidesPerView: 4 },
              }}
            >
              {slideImg.map((slide, index) => (
                <SwiperSlide key={`slider-img${index}`}>
                  <img 
                    src={import.meta.env.VITE_API_URL_FILE + slide.img} 
                    alt={`Slide ${index + 1}`}
                    className="slider-image"
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </section>
    </>
  );
};

export default Slider;