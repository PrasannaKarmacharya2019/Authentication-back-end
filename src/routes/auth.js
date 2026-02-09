import express from "express";
import { Router } from "express";
import {users} from "../data/user.js"

const router=express.Router();

router.post('/signup',(req,res)=>{
    const {username,password}=req.body;
    console.log("req:",req,"res:", res);

    if(!username||!password){
        return res.status(401).send({message:" Username and passowrd required"})
    }
const existingUser=users.find(u=>u.username===username)
if (existingUser)
    {
        return res.status(400).send({mess:"User already exists"});
    }

const newUser=  {
     id:users.length+1,
      username,
       password,
       role: "user"
    }
users.push(newUser);
res.status(201).send({mess:"Sign-up successful",id:newUser.id,user:newUser.username});
})



// for login
router.post('/login', (req, res) => {
    const { username, password } = req.body;
    console.log("Here is datas", username, password);
    const user = users.find(u => u.username === username);
    console.log("Find user is:", user.password);
    if (!user) return res.status(401).send({ mess: "Invalid Login Username" });
    if (user.password !== password) return res.status(401).send({ message: "Invalid password" })
    req.session.user = { id: user.id, username: user.username, role: user.role };
    res.send({ message: "Login successful" ,logger:username});

})

// for logout
router.post('/logout', (req, res) => {
  req.session.destroy((err)=>{
    if(err)
        {
    return res.status(401).send({mess:"Logout failed"})
} 
});
  res.send({ message: "Logout successful" });
});

export default router;