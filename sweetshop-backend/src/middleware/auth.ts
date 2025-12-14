import jwt from "jsonwebtoken";

export function auth(req:any,res:any,next:any){
  const token = req.headers.authorization?.split(" ")[1];
  if(!token) return res.status(401).json({error:"No token"});
  try{
    const decoded = jwt.verify(token,"SECRET");
    req.user = decoded;
    next();
  }catch{res.status(401).json({error:"Invalid token"});}
}

export function admin(req:any,res:any,next:any){
  if(req.user.role !== "admin") return res.status(403).json({error:"Admin only"});
  next();
}
