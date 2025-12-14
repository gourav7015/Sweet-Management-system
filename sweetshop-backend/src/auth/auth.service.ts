import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
const prisma = new PrismaClient();

export async function registerUser(username:string,password:string,role:string){
  const hashed = await bcrypt.hash(password,10);
  return prisma.user.create({data:{username,password:hashed,role}});
}

export async function loginUser(username:string,password:string){
  const user = await prisma.user.findUnique({where:{username}});
  if(!user) throw new Error("User not found");
  const valid = await bcrypt.compare(password,user.password);
  if(!valid) throw new Error("Invalid password");
  const token = jwt.sign({id:user.id,role:user.role},"SECRET",{expiresIn:"1d"});
  return {token,user};
}
