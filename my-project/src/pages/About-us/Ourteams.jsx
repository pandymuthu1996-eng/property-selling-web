import staff1 from "../../assets/staff1.png";
import staff2 from "../../assets/staff2.png";
import staff3 from "../../assets/staff3.png";
import staff4 from "../../assets/staff4.png";
import staff5 from "../../assets/staff5.png";

// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

// Import required modules
import { Pagination } from 'swiper/modules';



function Ourteams() {
    const staffDetails = [
        { id: 1, img: staff1, post: "Founder", name: "Dharani Dhanavandhani" },
        { id: 2, img: staff2, post: "Co-Founder", name: "Neelagandan" },
        { id: 3, img: staff3, post: "Manager", name: "Raja Rajeshvari" },
        { id: 4, img: staff4, post: "Co-Founder", name: "Dharani Dhanavandhani" },
        { id: 5, img: staff5, post: "Senior Staff", name: "Dharani Dhanavandhani" },
    ];


    return (
        <>
        <h1 className="container mx-auto px-4 sm:px-6 md:px-10 lg:px-20 text-2xl sm:text-3xl font-semibold pt-4 pb-8 text-center text-gray-400 uppercase">Meet our team</h1>
            <Swiper
                spaceBetween={30}
                pagination={{ clickable: true }}
                modules={[Pagination]}
                breakpoints={{
                    320: {
                        slidesPerView: 1,
                        spaceBetween: 10,
                    },
                    640: {
                        slidesPerView: 2,
                        spaceBetween: 20,
                    },
                    1024: {
                        slidesPerView: 4,
                        spaceBetween: 30,
                    },
                }}
                className="mySwiper container "
            >

                {staffDetails.map((item) => (
                    <SwiperSlide key={item.id}>
                        <div className="flex flex-col items-center">
                            <img src={item.img} alt={item.name} className="w-[300px]" />
                            <h3 className="font-medium mt-2">{item.post}</h3>
                            <p className="text-gray-800 mb-10">{item.name}</p>
                        </div>
                    </SwiperSlide>
                ))}


            </Swiper>


        </>
    );
};
export default Ourteams;