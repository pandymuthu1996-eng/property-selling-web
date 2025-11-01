import {CircleArrowOutUpRight} from "lucide-react";

function Contentset(props){
      return(
        <>
        {/* container mx-auto px-4 sm:px-6 md:px-10 lg:px-20 */}
    <div className=" flex-col">
        {/* content-section */}
        <div>      
            <h1 className=" text-3xl sm:text-5xl font-semibold pb-4 text-black-800">{props.maninconth}</h1>
            <p className=" line-clamp-3">{props.subcont}</p>
        </div>
        {/* button,icons-section */}
        <div className="flex justify-start items-center gap-6 py-4">
            <CircleArrowOutUpRight className=""/>
            
               <a href="#">
               <button disabled="disabled"  className="max-w-70 px-6 py-2 text-white rounded bg-[#CFB414] hover:bg-[#62A938] transition duration-300 ">{props.btncont}</button>
               </a>    
            
            
        </div>
    </div>
        </>
      );

};
export default Contentset;