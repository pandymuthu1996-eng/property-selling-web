import express from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import  db  from "../db.mjs";

import verifyToken from "../middleware/Middleware.mjs";

const salt = 10;
const router = express.Router();

// checking the server is work
router.get("/", (req, res) => {
  res.send("Hello from Express!");
});

router.post("/signup", (req,res) => {
  const {username , emailid , password}=req.body ;
  const query = "insert into user_profile (user_name , email_id, password) values (?,?,?)";
  
    bcrypt.hash(password.toString(), salt, function(err, hash) {
        if (err) return res.status(500).json({Error: "Error for hassing password"}); // Store the 'hash' in  database
          db.query(query, [username , emailid, hash], (err, result)=>{
    if(err){return  res.status(500).json({ error : err.message })};
    // prevent form the duplicated data enter condition
    if (err.code === "ER_DUP_ENTRY") {
          return res.status(400).json({ message: "Username or email already exists" });
        }
    res.json({message:"User registered successfully!"});
  });
    });

}); 

//  API for sign-in 
router.post("/signin",(req,res)=>{
   const {username, password} =req.body;

  //  checking the database have the user
   const query = "select * from user_profile where user_name = ?";
   db.query(query,[username],(err,result)=>{
    if(err) return res.status(500).json({error:err.message});

    // check user
    if (result.length === 0) {
      return res.status(400).json({ message: "User not found" });
    };
   
    // compare password entered vs hashed password in DB
    const user = result[0];
    bcrypt.compare(password.toString(),user.password, (err,isMatch)=>{
        if(err){return res.status(500).json({ error: "Error while checking password" });};

        if (!isMatch) {
        return res.status(400).json({ message: "Incorrect password"});
      }
      
            //  if match, login success
      // genetate token
      const token = jwt.sign({ id: user.id, username: user.user_name },"my_secret_key",{ expiresIn: "1 days" } );
      res.json({ message: "User login successful!" , token});   
    });

   });

});

//  API for the get verified used name and email details form the database
router.get("/verify", verifyToken, async (req, res) => {
  try {
    const query = "SELECT user_name, email_id FROM user_profile WHERE id = ?";
    db.query(query, [req.user.id], (err, result) => {

      if (err) {
        return res.status(500).json({ message: "Error on database", error: err.message });
      }

      if (result.length === 0) {
        return res.status(404).json({ message: "User not found" });
      }

      const user = result[0];
      res.json({ user_name: user.user_name, email: user.email_id });
    });

  } catch (err) {
    res.status(500).json({ message: "Error in the server", error: err.message });
  }
});

export default router;