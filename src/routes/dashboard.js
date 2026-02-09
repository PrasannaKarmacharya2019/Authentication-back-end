import { Router } from "express";
import { isadmin } from "../middleware/role.js";
import { isLoggedIn } from "../middleware/auth.js";
import { users } from "../data/user.js"; 

const router = Router();


router.get("/dashboard", isLoggedIn, (req, res) => {
  const user = req.session.user;
  if (user.role === "admin") {
    return res.status(201).send({ message: "Welcome to Dashboard as admin. Please proceed to admin page" });
  }
  
  res.send({
    message: "Welcome to User Dashboard",
    user: user,
 
    // userData: users.find(u => u.id === user.id),
  });
});


router.get("/admin", isLoggedIn, isadmin, (req, res) => {
  const user = req.session.user;
  res.send({
    message: "Welcome to Admin Dashboard",
    user: user,
       allUsers: users,
  });
});

export default router;