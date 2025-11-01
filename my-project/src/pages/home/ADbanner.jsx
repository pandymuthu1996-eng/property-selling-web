import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/autoplay';
import { Autoplay } from 'swiper/modules';
import autobanner1 from "../../assets/autobanner1.png";
import autobanner2 from "../../assets/autobanner2.png";
import autobanner3 from "../../assets/autobanner3.png";

function Adbanner(){

    return(
        <>
    <div className='container mx-auto px-4 sm:px-6 md:px-10 lg:px-20'>
    <Swiper
      modules={[Autoplay]}
      autoplay={{ delay: 3000, disableOnInteraction: false }}
      loop={true}
      slidesPerView={1}
    >
      <SwiperSlide><img src={autobanner1} alt="Banner 1" /></SwiperSlide>
      <SwiperSlide><img src={autobanner2} alt="Banner 2" /></SwiperSlide>
      <SwiperSlide><img src={autobanner3} alt="Banner 3" /></SwiperSlide>
    </Swiper>

    </div>
        </>
    );

};
export default Adbanner;