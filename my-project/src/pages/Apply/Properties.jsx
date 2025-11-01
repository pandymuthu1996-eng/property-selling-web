import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Wallet, BedDouble } from 'lucide-react';


// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

// Import required modules
import { Pagination } from 'swiper/modules';


function Properties() {

    const [selectedImg, setSelectedImg] = useState(null);
    const [filter, setFilter] = useState([]);
    // navigate hook used to back to the page
    const navigate = useNavigate();
    // params to get the current url path
    const { id } = useParams();
    // state to hold the properties details from the properties.json file
    const [properties, setProperties] = useState([]);
    // fetching the data using useeffects hook
    useEffect(() => {
        fetch("/properties.json")

            .then((res) => res.json())
            .then((data) => {
                // get the data which id i selected form the properties.json
                const found = data.find((p) => p.id === Number(id));
                setProperties(found);
                console.log(found);

                // Filter related properties (same type, exclude current one)
                if (found) {
                    const related = data.filter((p) => (p.type === found.type && p.id !== found.id));
                    setFilter(related);
                    console.log(related);
                }
            })
    }, []);
    return (
        <>
            <div className="container mx-auto px-4 sm:px-6 md:px-10 lg:px-20 ">
                <div onClick={() => navigate(-1)} className="cursor-pointer flex gap-2 hover:text-green-600 py-3 inline-flex ">
                    <ArrowLeft />
                    <p>Back to the Apply</p>
                </div>
                {/* properties dynamic full details */}
                <div>

                    <h1 className="text-3xl font-bold py-4">{properties.name}</h1>

                    {(properties.video) ? <video src={properties.video} controls
                        className="w-full h-160 object-cover rounded-lg border border-gray-300" />
                        : <img src={properties.image} alt="property sample video" className="w-full h-160 object-cover rounded-lg border border-gray-300" />}

                </div>
                {/* maping the sample images set */}
                <div className="flex flex-wrap justify-center gap-4 mt-2">
                    {properties.sampimg?.map((img, index) => (
                        <img key={index} src={img} alt={`Sample ${index + 1}`} className="w-70 h-40 object-cover rounded-lg border border-gray-300 m-2"
                            onClick={() => setSelectedImg(img)}
                        />
                    ))}

                    {selectedImg && (
                        <div
                            className="fixed inset-0 bg-black bg-opacity-20 flex items-center justify-center z-50"
                            onClick={() => setSelectedImg(null)} // click outside to close
                        >
                            <img src={selectedImg} alt="Full view" className="w-full max-w-4xl object-contain" />
                        </div>
                    )}

                </div>
                {/* showmore-button-section */}
                <div className="flex justify-center item-center pt-4">
                    <button className="max-w-70 px-6 py-2 text-white rounded bg-[#62A938] hover:bg-[#DABE17] transition duration-300 "
                    >view Properties</button>
                </div>

                {/* propties basic details */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pt-10" >
                    <div className="pb-4">
                        <h2 className="font-bold pb-2">{properties.name}</h2>
                        <p>{properties.description}</p>
                    </div>
                    <div className="flex gap-10">
                        <p className="flex gap-4 "><span><Wallet /></span>{properties.amount}</p>
                        <p className="flex gap-4"><span><BedDouble /></span>{properties.bedrooms}</p>
                    </div>
                </div>

                {/* properies types */}
                <div className="flex-col px-6 py-8 sm:py-10  bg-black justify-items-start sm:justify-items-center my-4">
                    <>
                        <h2 className="pb-4 text-white">Property Type : <span className="font-bold text-white ">{properties.proptype}</span></h2>
                        {/* divider */}
                        <div className='w-[30%] h-0.5 bg-gray-700 content-none'></div>
                    </>
                    <div className=" flex flex-col sm:flex-row gap-2 sm:gap-10 py-6">
                        <p className="text-white">Date available : <span className="font-bold text-white">{properties.date}</span></p>
                        <p className="text-white">Furnishing : <span className="font-bold text-white">{properties.Furnishing}</span></p>
                        <p className="text-white">Area : <span className="font-bold text-white">{properties.area}</span></p>
                        <p className="text-white">Deposit : <span className="font-bold text-white">{properties.Deposit}</span></p>
                    </div>
                </div>

                {/* Key features */}
                <div className="bg-gray-100 py-8 px-6 justify-items-start sm:justify-items-center ">
                    <h2 className="text-center pb-4 font-bold">Key Features</h2>
                    <div className=" flex flex-wrap flex-col sm:flex-row gap-1 sm:gap-10 ">
                        {
                            properties.features?.map((value, key) => (

                                <ul key={key} className="flex-row gap-2 ">
                                    <li>{value}</li>
                                </ul>

                            ))
                        }
                    </div>

                </div>

                {/* overview */}
                <div className=" py-8 ">
                    <h2 className=" text-3xl font-medium text-gray-700 py-4">Overview</h2>
                    <p className=" text-black">{properties.overview}<span>Vel curabitur convallis rhoncus metus nam pulvinar sed sed. Quam semper at aliquet felis sit vel sed nulla. Blandit lobortis
                        Lorem ipsum dolor sit amet consectetur. Egestas donec neque bibendum tempus. Sed elementum nunc elit cursus amet. Dictumst in fringilla quis id fames non. In massa quam viverra auctor vulputate amet ullamcorper integer. Arcu faucibus maecenas tortor suspendisse et eget proin faucibus. A id quam id ornare mi. Mauris quis erat tristique semper urna enim. Amet risus volutpat molestie elementum pharetra non leo malesuada ultrices. Velit id ipsum magna ac ligula amet justo.
                        Augue sit sed auctor adipiscing congue iaculis. Sed risus nibh ut lectus mattis. Vestibulum sit porttitor pretium sed pharetra enim nibh vitae. Quam leo nulla luctus ac tristique mattis elit elementum nibh. Id vitae mattis eleifend pulvinar sed. Elementum nibh aliquet scelerisque neque nibh sagittis fringilla vel neque. Malesuada nisl tortor tincidunt aliquam ultrices et lectus ut urna
                    </span></p>
                </div>

                {/* map section */}
                <div className="w-full h-80 sm:h-100 py-8 ">
                    <iframe
                        src={properties.map}   // map URL
                        title="Property Location"
                        className="w-full h-full border-0"
                        allowFullScreen
                        loading="lazy"
                    ></iframe>
                </div>
            </div>
            {/* related properties cards */}
            
            <div>
            <h2 className="text-3xl font-medium text-gray-700 py-6 sm:px-6 md:px-10 lg:px-20">Related your search</h2>
            <div className="">
                <Swiper
                    spaceBetween={10}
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
                        868: {
                            slidesPerView: 3,
                            spaceBetween: 20,

                        },
                        1024: {
                            slidesPerView: 4,
                            spaceBetween: 10,
                        },
                    }}
                    className="mySwiper "
                >
                    {filter.map((property) => (
                        <SwiperSlide className="flex items-center justify-items-center ">
                            <div className="w-80  ">
                                <div key={property.id}
                                    className=" bg-black mb-12 rounded-[px] rounded-lg hover:scale-110 transition-all duration-300 hover:shadow-xl/30 "
                                    onClick={() => { navigate(`/Properties/${property.id}`) }}
                                >
                                    
                                        <img src={property.image} alt={property.location} className="w-80 h-40 object-fit  rounded-lg " />
                                    

                                    <div className="pt-4 pb-6 pl-5">
                                        <h3 className="text-white text-xl pb-2">{property.location}</h3>
                                        <div className="flex gap-2 ">
                                            <p className="text-gray-200" >Type: {property.type}</p>
                                            <p className="text-gray-200">Bedrooms: {property.bedrooms}</p>
                                        </div>

                                        <p className="text-white  ">Amount: ₹{property.amount}</p>
                                    </div>

                                </div>
                            </div>
                        </SwiperSlide>
                    ))}

                </Swiper >
            </div>
            </div>
        </>
    );
};
export default Properties;