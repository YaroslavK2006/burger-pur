import useCrud from '../../hooks/useCrud';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/autoplay';

const Banner = () => {
    const { items: banner } = useCrud('banner');
    console.log(banner);

return (
<>
    <section className="banner">
        <img className='slider_img' src={import.meta.env.VITE_API_URL_FILE + banner[0]?.img} alt="" />
    </section>
</> 
)
};

export default Banner;