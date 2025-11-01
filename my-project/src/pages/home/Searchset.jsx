import {ChevronDown} from "lucide-react";
import proptimg from "../../assets/proptimg.png";

function Searchset(){

  const carddata =[
    {
        price: " ₹84521 Onward ",
        type : "Rent House",
        img : proptimg,
    },
  ];

  const cards=[];

    for (let i = 0; i < 8; i++) {
        const items= carddata[0];

           cards.push(
      <div
        key={i}
        className="w-60 bg-white hover:bg-black group rounded-lg shadow-lg overflow-hidden transition-all duration-300 hover:scale-105 "
      >
        <img src={items.img} alt={items.type} className="w-full h-60 object-cover" />
        <div className="p-3 text-center group">
          <h3 className="group-hover:text-white text-gray-800 font-semibold">{items.type}</h3>
          <p className="text-green-600 font-bold">{items.price}</p>
        </div>
      </div>
    ); 
       
    }

    return(
        <>
<div className="bg-[#EFEDDF]">
         
<div className="relative">
         {/* total-seach-form-section-start */}
         <div className="container mx-auto px-4 sm:px-6 md:px-10 lg:px-20 bg-[#EBFFE5] w-fit pb-8 pt-3 shadow-xl absolute z-10 top-[-50px] left-1/2 transform -translate-x-1/2 ">
            <p className="text-center pb-4 pt-2">Search properties for sale and to rent</p>
             <form className="flex gap-2 item-center justify-center">
                 <select name="cars" id="cars"
                 className=" max-w-80 py-2 px-4 border  text-white bg-[#DABE17] text-gray-700 focus:outline-none  transition-all duration-300 ease-in-out"
                 >
                    
    <option value="volvo" className="text-gray-800 bg-white">Rent</option>
    <option value="saab" className="text-gray-800 bg-white">New Prop</option>
    <option value="opel" className="text-gray-800 bg-white">New Home</option>
    <option value="audi" className="text-gray-800 bg-white">Appartment</option>
    
                 </select>
        {/* inputset */}
                 <input type="input" placeholder="Search location..."
                 className="max-w-80 pl-4 pr-4 py-2 border border-gray-300 focus:outline-none focus:ring-2  focus:ring-blue-400 transition"
                 />

        {/* button */}
                <button className="bg-black text-white px-8 py-2 hover:bg-[#62A938]">Search</button>
             </form>

         </div>
         {/* seachset-section-end */}
</div>

    {/* cards-section-datashow */}
    <div className="container mx-auto px-4 sm:px-6 md:px-10 lg:px-20 flex flex-col  pt-30 pb-10">
             <div className=" flex flex-wrap item-center justify-center gap-12 pb-8"
      >{cards}
             </div>
    {/* showmore-button-section */}
           <div className="flex justify-center item-center">
           <button className="max-w-70 px-6 py-2 text-white rounded bg-[#62A938] hover:bg-[#DABE17] transition duration-300 "
           >View More Properties</button>
           </div>
    </div>

</div>
        </>
    );
};

export default Searchset;