import Contentset from "./Contentset";
import about1 from "../../assets/about1.png";
import about2 from "../../assets/about2.png";



function Aboutcomp(){

return(
    <>
    {/* about-section-1 */}

    <div className="flex flex-col sm:flex-row py-10 gap-10 items-center container mx-auto px-4 sm:px-6 md:px-10 lg:px-20">
        <img src={about1} alt="aboutimg1" className="w-full sm:w-1/2" />

    <div className="flex flex-col sm:flex-row">
        <Contentset 
        maninconth="Instant free online valuation with our expert" 
        subcont="Lorem ipsum dolor sit amet consectetur. Hendrerit fermentum 
        urna pharetra dolor sit amet consectetur Lorem ipsum dolor sit amet consectetur. Hendrerit fermentum urna pharetra dolor sit amet consectetur"
        btncont="Get instant valuaton "/>
    </div>
    </div>

    {/* about-section-2 */}
    <div className=" bg-[#F8F8F8]">
    <div className="flex flex-col sm:flex-row py-10 gap-10 items-center container mx-auto px-4 sm:px-6 md:px-10 lg:px-20">
    
    <div className="flex flex-col sm:flex-row">
        <Contentset 
        maninconth="We turn people's dream properties into reality." 
        subcont="Lorem ipsum dolor sit amet consectetur. Hendrerit fermentum urna pharetra fermentum urna pharetra dolor sit amet consectetur"
        btncont="let my property"/>
    </div>

     <img src={about2} alt="aboutimg1" className="w-full sm:w-1/2" />
    </div> 
    </div>

    

    </>
);


};
export default Aboutcomp;