import mainbanner from "../../assets/bg-banner.png";
import bannerlogo from "../../assets/banner-logo.png";

function Bannersection(){
    return(
        <>
            <div
               className="bg-cover bg-center h-[500px] w-full flex align-items-center "
               style={{ backgroundImage: `url(${mainbanner})` }}
            >
            <div className="container mx-auto px-4 sm:px-6 md:px-10 lg:px-20 flex justify-between items-center ">
            {/* right-side-content-with-btns*/}
            <div className="flex flex-col ">
               <h1 className="md:text-6xl text-[2rem] md:tracking-wide font-semibold text-white pb-2 min-w-150">Discover Properties <br /> That Match Your <br />Lifestyle</h1>
               <p className="text-white pb-4  max-w-100 sm:max-w-150">From cozy apartments to luxurious villas, we help you find properties
               tailored to your needs and preferences.</p>
             <div className="flex gap-x-6  ">
                <button className="px-6 py-2  text-white rounded bg-[#DABE17] hover:bg-[#62A938]">About us</button>
                <button className="px-6 py-2  text-white rounded bg-[#62A938] hover:bg-[#DABE17]">Find properties</button>
             </div>

           
            </div>
            {/* left-side-img */}
            <div>
                <img src={bannerlogo} alt="bannerlogo"  className="hidden sm:block"/>
            </div>
                     </div>       
               
               
            </div>

               
        </>

    )
};
export default Bannersection;