import footerlogo from "../assets/footerlogo.png";
import floating from "../assets/floating.png";
import facebook from "../assets/facebook.png";
import insta from "../assets/instagram.png";
import linked from "../assets/linkedin.png";

function Footerset(){

        const menus =[
        { id:1, menu: "Home", link: "/",},
        { id:2, menu: "Servie", link: "/",},
        { id:3, menu: "About", link: "/",},
        { id:4, menu: "About us", link: "/",},
    ];
        const servlink = [
            { id:1, title:"Rent Rooms", link: "#"},
            { id:2, title:"Rent Flats", link: "#"},
            { id:3, title:"Sell Plots", link: "#"},
            { id:4, title:"Landlords", link: "#"},
            { id:5, title:"New Home", link: "#"},

        ];

        const foreachdata = [];

        servlink.forEach((items)=>{ 
            foreachdata.push(
                    <li key={items.id}>
                      <a href={items.link} className="block text-white hover:text-yellow-600 transition">
                        {items.title}
                      </a>
                    </li>
                   )})
                  

    return(
        <>
        {/* floting-numberset */}
    <div className="relative mt-30">
        <div className="flex absolute z-10 top-[-90px] left-1/2 transform -translate-x-1/2">
         <img src={floating} alt="" className="w-[60rem] hidden md:block"/>
        </div>

        <div className="flex-col bg-[#1E531A]">
        {/*flotingset-on right side when in md size */}
         <img src={floating} alt="" className="w-[40rem] block md:hidden "/>
        {/* footer-links and all things */}
        <div className="flex container mx-auto px-4 sm:px-6 md:px-10 lg:px-20 justify-between gap-10 flex-wrap flex-col sm:flex-row bg-[#1E531A] pt-2 md:pt-40 pb-20 ">
            <div className="flex flex-col">
                <img src={footerlogo} alt="" className="w-fit"/>
                <p className="text-[18px] text-[#B2B1B1] pb-2">Turning dreams into reality</p>
                <p className="max-w-120 text-white">"Experience unparalleled service and expertise as we guide you to your dream home, ensuring a seamless and stress-free real estate journey."</p>
            </div>
            {/* service links */}
            <div className="">
                  <h3 className="text-[18px] text-[#B2B1B1] pb-2">Service links</h3>
                  <ul>{foreachdata}</ul>
            </div>
            {/* menu link */}
            <div className="">
                <h3 className="text-[18px] text-[#B2B1B1] pb-2">Menu links</h3>
                <ul>
                {menus.map((items) =>(
                    <li key={items.id} >
                        <a
                          href={items.link}
                          className="block text-white hover:text-yellow-600 transition"
                        >
                        {items.menu}
                        </a>
                    </li>
                ))}
                </ul>
            </div>
            {/* address section */}
            <div className="address">
                <h3 className="text-[18px] text-[#B2B1B1] pb-2">Address</h3>
                <p className="max-w-70 text-white">Maplewood Studios
                   1234 Elmwood Crescent
                   Unit 7B
                   Toronto, ON M4B 1V7
                   Canada
                </p>
            </div>
            {/* address section */}
            <div className="flex gap-3">
              <a href="#"><img src={facebook } alt="fbk" className="w-10 h-10"/></a>  
               <a href="#"><img src={insta} alt="insta" className="w-10 h-10" /></a> 
                <a href="#"><img src={linked} alt="linkedin" className="w-10 h-10"/></a>
            </div>


        </div>
        </div>
        {/* tems and condition */}
        <div className=" flex justify-between items-center bg-black py-6  px-8">
            <p className="text-white">Copyright © earthunlimited 2024</p>
            <div className="flex gap-6">
                <p className="text-white">Terms & conditions</p>
                <p className="text-white">Privacy</p>
                <p className="text-white">Cookies</p>
            </div>

        </div>
    </div>
        </>
    );
};
export default Footerset;