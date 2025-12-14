import { Request, Response } from "express";
import { registerUser, loginUser } from "./auth.service.js";

export async function registerController(req:Request,res:Response){
  try{
    const {username,password,role} = req.body;
    const user = await registerUser(username,password,role);
    res.status(201).json({message:"Registered",user});
  }catch(e:any){res.status(400).json({error:e.message});}
}

export async function loginController(req:Request,res:Response){
  try{
    const {username,password} = req.body;
    const data = await loginUser(username,password);
    res.json(data);
  }catch(e:any){res.status(400).json({error:e.message});}
}
