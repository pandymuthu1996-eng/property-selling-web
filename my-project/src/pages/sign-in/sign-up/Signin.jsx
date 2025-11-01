import { useNavigate } from "react-router-dom";
import { Search , CircleUserRound, Mail, RectangleEllipsis, LockKeyhole} from 'lucide-react';
import { Link } from "react-router-dom";
import { useState, useEffect, useRef } from "react";


function Signin(){
     const navigate = useNavigate();
     const [form,setForm]=useState({  // for form input field data store
            username:"",
            password:"",
            
        });
        const [error, setError]=useState({   // for error data store
            username :"",           
            password:"",
        });
    //  handlechages function 
     const handleChange = (e)=>{
            const { name, value }= e.target 
     setForm( (preview)=>({...preview, [name]: value}) ); };

      //  form submit function 
      const handleSubmit = async(e)=>{
             e.preventDefault();
             console.log(form);
             const newError = {};  // error store object
             // form validation section
             if(!form.username.trim()){newError.username = "Username is required";}
             if(!form.password.trim()){newError.password = "password is required";}
            
             // If there are validation errors, show them and stop
             if (Object.keys(newError).length > 0) {
               setError(newError);
               console.log("Error msg:", newError);
               return;
             };
            
              // if no error in the form run the backend api connection verify
  try{
    const response = await fetch("http://localhost:5000/api/auth/signin", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username: form.username,
        password: form.password,
      }),
    });
    // received backend response
    const data = await response.json();
    if(response.ok){
      alert(data.message || "Signin successful!");
    //   console.log("Signin success:", data);
      localStorage.setItem("token", data.token);
      navigate("/"); // navigate only after success
    }


  } catch (err) {
    console.error("Error connecting to server:", err);
    // setMessage("Error connecting to server");
    alert("Error connecting to server");
  }



      };

    return(
        <>
                    <div className="min-h-screen flex items-center justify-center bg-linear-to-r from-cyan-500 to-blue-500">
                <div className="bg-white drop-shadow-lg rounded-[1vw] px-6 py-4 w-full max-w-md flex flex-col ">
                    <h3 className="text-center text-3xl sm:text-3xl font-semibold pb-4 text-black-800 pt-3">Sign-In</h3>
                    <form action="" className="flex flex-col  p-4  flex items-center" onSubmit={handleSubmit}>
                        <div className="relative  w-full mb-4 ">
                            <CircleUserRound className="absolute top-2 left-2 w-6 h-6 text-gray-400" />
                            <input type="text" name="username" placeholder="Enter the user name" value={form.value}
                                className=" pl-10 w-full border p-2 rounded  focus:outline-none focus:ring-2 focus:ring-blue-400 border-gray-300 focus:border-none"
                                onChange={handleChange} />
                                {error.username && <p className="text-rose-500">{error.username}</p>}
                        </div>
                        {/* <div className="relative  w-full  ">
                            <Mail className="absolute top-2 left-2 w-6 h-6 text-gray-400" />
                            <input type="text" name="mailid" placeholder="Enter the mail_id"
                                className="pl-10 w-full border p-2 rounded mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400 border-gray-300 focus:border-none"
                            />
                        </div> */}
                        <div className="relative  w-full mb-4 ">
                            <RectangleEllipsis className="absolute top-2 left-2 w-6 h-6 text-gray-400" />
                            <input type="password" name="password" placeholder="password" value={form.value}
                                className="pl-10 w-full border p-2 rounded  focus:outline-none focus:ring-2 focus:ring-blue-400 border-gray-300 focus:border-none"
                            onChange={handleChange}
                            />
                            {error.password && <p className="text-rose-500">{error.password}</p>}
                        </div>

                        <button className=" bg-blue-600 text-white px-10 py-2 rounded-lg hover:bg-blue-700 w-fit text-center block"
                          type="submit"
                          
                        >Submit</button>
                    </form>
                    <p className="text-center">Dont have an account  <span onClick={() => { navigate("/signup") }}
                        className="text-blue-600 cursor-pointer"
                        >Sign-Up</span></p>
                </div>
            </div>
        </>
    );
};
export default Signin;