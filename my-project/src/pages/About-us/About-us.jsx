import bannerlogo from "../../assets/banner-logo.png";
import aboutusbanner from "../../assets/aboutusbanner.png";
import ContentSetAbout from "./ContentSetAbout";
import Abtbanner1 from "../../assets/Abtbanner1.png";
import Datacounts from "./Datacounts";
import Ouerteams from "./Ourteams";
import about2ndimg from "../../assets/about2ndimg.png";
import about3rdimg from "../../assets/about3rdimg.png";
function Aboutus() {
    return (
        <>
            {/* banner-section-start here */}
            <div
                className="bg-cover bg-center h-[500px] w-full flex align-items-center "
                style={{ backgroundImage: `url(${aboutusbanner})` }}
            >
                <div className="container mx-auto px-4 sm:px-6 md:px-10 lg:px-20 flex justify-between items-center ">
                    {/* right-side-content-with-btns*/}
                    <div className="flex flex-col ">
                        <h1 className="md:text-6xl text-[2rem] md:tracking-wide font-semibold text-white pb-4 min-w-150">About us</h1>
                        <p className="text-white pb-4  max-w-100 sm:max-w-150">In 2015, we introduced our Guaranteed Rental Scheme, offering landlords 3-5 year lease agreements that ensure consistent rental income.
                            This initiative has provided numerous landlords with the assurance of a stable financial return..</p>
                    </div>
                    {/* left-side-img */}
                    <div>
                        <img src={bannerlogo} alt="bannerlogo" className="hidden sm:block" />
                    </div>
                </div>


            </div>
            {/* banner-section-end-here */}

            {/* 1st props method content form the contentsetfile */}
            <div className=" bg-[#F8F8F8]">
                <div className="flex flex-col sm:flex-row py-10 gap-10 items-center container mx-auto px-4 sm:px-6 md:px-10 lg:px-20">

                    <div className="flex flex-col sm:flex-row">
                        <ContentSetAbout
                            maninconth="Company Overview."
                            subcont="Notts Relocate was established in 2013 with a mission to deliver exceptional property management services.
        Recognizing the need for scale, founder & HMO landlord Mike Smith initiated a strategic expansion to include properties from other landlords alongside his own properties. This ensured Mike could have a highly responsive team, 
        low voids and could get the service he found lacking when he had previously used agents."

                            maninconth2="Guaranteed Rental Scheme."
                            subcont2="In 2015, we introduced our Guaranteed Rental Scheme, offering landlords 3-5 year lease agreements that ensure consistent rental income.
         This initiative has provided numerous landlords with the assurance of a stable financial return.
         Many of our agent and landlord clients we signed way back in 2015 are still with us today."
                        />
                    </div>

                    <img src={Abtbanner1} alt="AboutBanner" className="w-full sm:w-1/2" />
                </div>
            </div>

            {/* datacounts data form the Datacounts file */}
            <Datacounts />

            {/* 2nd props method content form the contentsetfile */}
            <div className=" bg-[#F8F8F8]">
                <div className="flex flex-col sm:flex-row py-10 gap-10 items-center container mx-auto px-4 sm:px-6 md:px-10 lg:px-20">
                    <img src={about2ndimg} alt="AboutBanner" className="w-full sm:w-1/2" />
                    <div className="flex flex-col sm:flex-row">
                        <ContentSetAbout
                            maninconth="Company Overview."
                            subcont="Notts Relocate was established in 2013 with a mission to deliver exceptional property management services.
        Recognizing the need for scale, founder & HMO landlord Mike Smith initiated a strategic expansion to include properties from other landlords alongside his own properties. This ensured Mike could have a highly responsive team, 
        low voids and could get the service he found lacking when he had previously used agents."

                            maninconth2="Guaranteed Rental Scheme."
                            subcont2="In 2015, we introduced our Guaranteed Rental Scheme, offering landlords 3-5 year lease agreements that ensure consistent rental income.
         This initiative has provided numerous landlords with the assurance of a stable financial return.
         Many of our agent and landlord clients we signed way back in 2015 are still with us today."
                        />
                    </div>
                </div>
            </div>

            {/*3rd props method content form the contentsetfile */}
            <div className=" bg-[#F8F8F8]">
                <div className="flex flex-col sm:flex-row py-10 gap-10 items-center container mx-auto px-4 sm:px-6 md:px-10 lg:px-20">

                    <div className="flex flex-col sm:flex-row">
                        <ContentSetAbout
                            maninconth="Company Overview."
                            subcont="Notts Relocate was established in 2013 with a mission to deliver exceptional property management services.
        Recognizing the need for scale, founder & HMO landlord Mike Smith initiated a strategic expansion to include properties from other landlords alongside his own properties. This ensured Mike could have a highly responsive team, 
        low voids and could get the service he found lacking when he had previously used agents."

                            maninconth2="Guaranteed Rental Scheme."
                            subcont2="In 2015, we introduced our Guaranteed Rental Scheme, offering landlords 3-5 year lease agreements that ensure consistent rental income.
         This initiative has provided numerous landlords with the assurance of a stable financial return.
         Many of our agent and landlord clients we signed way back in 2015 are still with us today."
                        />
                    </div>

                    <img src={about3rdimg} alt="AboutBanner" className="w-full sm:w-1/2" />
                </div>
            </div>

            {/* ouer teams section data fron the Ouerteams file */}
            <Ouerteams />
        </>
    );
};
export default Aboutus;