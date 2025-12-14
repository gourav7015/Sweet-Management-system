import express from "express";
import cors from "cors";
import authRoutes from "./auth/auth.routes.js";
import sweetRoutes from "./sweets/sweets.routes.js";

const app = express();
app.use(express.json());
app.use(cors());

app.use("/api/auth", authRoutes);
app.use("/api/sweets", sweetRoutes);

app.get("/", (req,res)=>res.send("API OK"));

app.listen(3000,()=>console.log("Backend running on 3000"));
