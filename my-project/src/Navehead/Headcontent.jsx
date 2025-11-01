import React, { useState, useEffect } from "react";
 import { data, useNavigate } from "react-router-dom";
import searchic from "../assets/serach.png"; 
import profile from "../assets/profile-icn.png";
import { Search } from "lucide-react";

import GetUserinfo from "../pages/utility/GetUserinfo";  // authorized user details form database


function Headcontent(){
    // console.log(GetUserinfo);
    GetUserinfo().then((data) => console.log(data));

  const [user, setUser] = useState(null);

  useEffect(() => {
    GetUserinfo().then((data)=> setUser(data));
  }, []);


    const navigate = useNavigate();
    // const navigatelink = ()=>{
    //     navigate("#"); 
    // }

    return(
           <>

    <div className="container mx-auto px-4 sm:px-6 md:px-10 lg:px-20">
                <div className='flex justify-center lg:justify-end bg-white items-center gap-4 py-2 '>

    
        {/* searchset */}
        {/* <div className="flex gap-2 items-center ">
         <img src={searchic} alt="search" className=" flex w-6 h-6  "/>
         <input 
          className="border border-gray-300 rounded-lg px-4 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition"
          type="text"
          placeholder="Find properties"
        //   value=""
        //   onChange={handleSearchChange}
        />
        </div> */}
            <div className="relative w-64">
      <Search className="absolute left-3 top-2.5 text-gray-400 w-5 h-5" />
      <input
        type="text"
        placeholder="Search..."
        className="w-full pl-10 pr-4 py-2 border rounded-lg border-gray-300 focus:outline-none focus:ring-2  focus:ring-blue-400 transition"
      />
    </div>


    {/* divider */}
    <div className='w-1 h-10 bg-gray-100 content-none'></div>

    {/* profile/login_signin section */}
    <button className= "flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
    
     >
        <img src={profile} alt="profileicon" />
      { user ? <span>{user.user_name}</span>:<span onClick={()=>{navigate("/Signup")}}>Sign-In</span>}  


    </button>

    </div>
    </div>

    
    </>
    )
 
};

export default Headcontent;