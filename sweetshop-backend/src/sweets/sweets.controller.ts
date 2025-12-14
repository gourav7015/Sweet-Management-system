import { Request, Response } from "express";
import { getAllSweets,searchSweets,createSweet,updateSweet,deleteSweet,purchaseSweet,restockSweet } from "./sweets.service.js";

export async function list(req:Request,res:Response){
  if(Object.keys(req.query).length) return res.json(await searchSweets(req.query));
  res.json(await getAllSweets());
}

export async function create(req:Request,res:Response){res.json(await createSweet(req.body));}

export async function update(req:Request,res:Response){
  res.json(await updateSweet(Number(req.params.id),req.body));
}

export async function remove(req:Request,res:Response){
  res.json(await deleteSweet(Number(req.params.id)));
}

export async function purchase(req:Request,res:Response){
  try{res.json(await purchaseSweet(Number(req.params.id)));}catch(e:any){res.status(400).json({error:e.message});}
}

export async function restock(req:Request,res:Response){
  res.json(await restockSweet(Number(req.params.id),req.body.qty));
}
