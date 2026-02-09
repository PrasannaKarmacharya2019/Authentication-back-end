const express = require('express');
const { users } = require('./src/data/user')
const session = require('express-session');

const app = express();

app.use(express.json());


app.use(session({
    secret:"Confidential",
    saveUninitialized: false,
    resave: false
}))

app.get('/', (req, res) => {
       res.send(users);
});

// for Signup
app.post('/signup', (req, res) => {
    const { username, password } = req.body;
    console.log("req:", req, "res:", res);

    if (!username || !password) {
        return res.status(401).send({ message: " Username and passowrd required" })
    }
    const existingUser = users.find(u => u.username === username)
    if (existingUser) {
        return res.status(400).send({ mess: "User already exists" });
    }

    const newUser = {
        id: users.length + 1,
        username,
        password,
        role: "user"
    };
    users.push(newUser);
    res.status(201).send({ mess: "Sign-up successful", id: newUser.id, user: newUser.username, password: newUser.password });
})

// for login
app.post('/login', (req, res) => {
    const { username, password } = req.body;
    console.log("Here is datas", username, password);
    const user = users.find(u => u.username === username);
    console.log("Find user is:", user.password);
    if (!user) return res.status(401).send({ mess: "Invalid Login Username" });
    if (user.password !== password) return res.status(401).send({ message: "Invalid password" })
    req.session.user = { id: user.id, username: user.username, role: user.role };
console.log("Succesful userlogin is:",user.username);
    res.status(201).send({ message: "Login successful",user: user.username})

})

// for logout
// app.post('/logout',(req,res)=>{
//   console.log("Before destruction Cookie session:",req.session.id);
//        req.session.destroy(console.log("After destruction Cookie session:",req.session.id));
// res.send({message:"Logout successful"})
// console.log("After destruction Cookie session part 2:",req.session.id)

// })


// for logout
app.post('/logout', (req, res) => {
  req.session.destroy((err)=>{
    if(err)
        {
    return res.status(401).send({mess:"Logout failed"})
} 

});
  res.send({ message: "Logout successful" });
});

// Start the server
app.listen(2000, () => {
    console.log('Server is running on http://localhost:2000');
});