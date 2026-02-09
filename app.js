import express from "express";
import session from "express-session";
import authRoutes from './src/routes/auth.js';
import dashboardRoutes from "./src/routes/dashboard.js";

const app=express();

app.use(express.json());

app.use(session({
    secret:"secretkey",
    saveUninitialized: false,
    resave: false
}))




app.use("/auth",authRoutes);
app.use("/auth", dashboardRoutes);

export default app;