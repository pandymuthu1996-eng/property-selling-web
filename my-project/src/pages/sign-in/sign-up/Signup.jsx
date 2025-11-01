import { useNavigate } from "react-router-dom";
import { Search , CircleUserRound, Mail, RectangleEllipsis, LockKeyhole} from 'lucide-react';
import { Link } from "react-router-dom";
import { useState, useEffect, useRef } from "react";


function Signup() {
    const navigate = useNavigate(); // navigate hooks for navigate  signup page to home page
    const [form,setForm]=useState({  // for form input field data store
        username:"",
        mailid:"",
        password:"",
        reEnterPasword:""
    });
    const [error, setError]=useState({   // for error data store
        username :"",
        mailid:"",
        password:"",
        reEnterPasword:""
    });
    // each input field data stored as a object in the error state
    const handleChange = (e)=>{
        // const name= e.target.name;
        // const value = e.target.value;
        const { name, value }= e.target
        setForm(
            (preview)=>({...preview, [name]: value})
        ) };
    // form submit conditon 
    const handleSubmit = async(e)=>{
        e.preventDefault();

      console.log("Form data:", form);
      const newError = {}; // error store object
      const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/; // regularexpression for password
      const mailpattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // form validation section
      if(!form.username.trim()){newError.username = "Username is required";}
      if(!form.mailid.trim()){newError.mailid = "mail id is empty" ;}
      if(form.password !== form.reEnterPasword){newError.reEnterPasword = "password is not match";}
      else if(!mailpattern.test(form.mailid)){newError.mailid = "Enter proper mail-Id";}
    // password match and empty field submition conditon
     if (form.password.trim()) {
     if (!passwordPattern.test(form.password)) {
     newError.password = "Password must be 8+ chars, include upper, lower, number & special symbol";
     }
     } else {
     newError.password = "Password is empty";
     }

      // If there are validation errors, show them and stop
  if (Object.keys(newError).length > 0) {
    setError(newError);
    console.log("Error msg:", newError);
    return;
  }

  // if no error in the form
  try{
    const response = await fetch("http://localhost:5000/api/auth/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username: form.username,
        emailid: form.mailid,
        password: form.password,
      }),
    });
    // reserved backend response
    const data = await response.json();
    if(response.ok){
      alert(data.message || "Signup successful!");
      console.log("Signup success:", data);
      navigate("/signin"); // navigate only after success
    }


  } catch (err) {
    console.error("Error connecting to server:", err);
    // setMessage("Error connecting to server");
    alert("Error connecting to server");
  }
    
  
    };  // on form submit function end

    return (
        <>
            <div className="min-h-screen flex items-center justify-center bg-linear-to-r from-cyan-500 to-blue-500">
                <div className="bg-white drop-shadow-lg rounded-[1vw] px-6 py-4 w-full max-w-md flex flex-col ">
                    <h3 className="text-center text-3xl sm:text-3xl font-semibold pb-4 text-black-800 pt-3">Registration</h3>
                    <form action="" className="flex flex-col  p-4  flex items-center" onSubmit={handleSubmit}>
                        <div className="relative  w-full mb-4 ">
                            <CircleUserRound className="absolute top-2 left-2 w-6 h-6 text-gray-400" />
                            <input type="text" name="username" placeholder="Enter the user name" value={form.value}
                                className=" pl-10 w-full border p-2 rounded  focus:outline-none focus:ring-2 focus:ring-blue-400 border-gray-300 focus:border-none" 
                                onChange={handleChange}/>
                            {error.username && <p className="text-rose-500">{error.username}</p>}
                        </div>
                        <div className="relative  w-full mb-4">
                            <Mail className="absolute top-2 left-2 w-6 h-6 text-gray-400" />
                            <input type="text" name="mailid" placeholder="Enter the mail_id" value={form.value}
                                className="pl-10 w-full border p-2 rounded  focus:outline-none focus:ring-2 focus:ring-blue-400 border-gray-300 focus:border-none"
                            onChange={handleChange}/>
                            {error.mailid && <p className="text-rose-500">{error.mailid}</p>}
                        </div>
                        <div className="relative  w-full mb-4 ">
                            <RectangleEllipsis className="absolute top-2 left-2 w-6 h-6 text-gray-400" />
                            <input type="text" name="password" placeholder="Set password" value={form.value}
                                className="pl-10 w-full border p-2 rounded  focus:outline-none focus:ring-2 focus:ring-blue-400 border-gray-300 focus:border-none"
                            onChange={handleChange}/>
                            {error.password && <p className="text-rose-500">{error.password}</p>}
                        </div>
                        <div className="relative  w-full mb-4 "> 
                            <LockKeyhole  className="absolute top-2 left-2 w-6 h-6 text-gray-400"/>
                            <input  type="password" name="reEnterPasword" placeholder="Re-enter password"  value={form.value}
                            className="pl-10 w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400 border-gray-300 focus:border-none"
                        onChange={handleChange}/>
                        {error.reEnterPasword && <p className="text-rose-500">{error.reEnterPasword}</p>}
                        </div>

                        <button className=" bg-blue-600 text-white px-10 py-2 rounded-lg hover:bg-blue-700 w-fit text-center block"
                          type="submit"
                        
                        >Submit</button>
                    </form>
                    <p className="text-center">Have an already account  <span onClick={() => { navigate("/signin") }}
                        className="text-blue-600 cursor-pointer">
                        Sign In</span></p>
                </div>
            </div>

        </>
    );
};
export default Signup;