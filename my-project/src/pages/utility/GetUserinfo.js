
const GetUserinfo = async ()=>{
    const token = localStorage.getItem ("token");
    if (!token) return null;

    try{

    const res = await fetch("http://localhost:5000/api/auth/verify", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,  
      },
    });

    
    if(!res.ok) {return null};

    const data = await res.json();
    return data;

    }catch(err){
        console.error("Token verify error:", err);
         return null;
    }
};

export default GetUserinfo;