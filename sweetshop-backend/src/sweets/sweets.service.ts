import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export function getAllSweets(){ return prisma.sweet.findMany(); }

export function searchSweets(q:any){
  return prisma.sweet.findMany({
    where:{
      name: { contains:q.name || "", mode:"insensitive"},
      category: q.category ? q.category : undefined,
      price: {
        gte: q.minPrice ? Number(q.minPrice) : undefined,
        lte: q.maxPrice ? Number(q.maxPrice) : undefined
      }
    }
  });
}

export function createSweet(data:any){ return prisma.sweet.create({data}); }

export function updateSweet(id:number,data:any){
  return prisma.sweet.update({where:{id},data});
}

export function deleteSweet(id:number){
  return prisma.sweet.delete({where:{id}});
}

export async function purchaseSweet(id:number){
  const sweet = await prisma.sweet.findUnique({where:{id}});
  if(!sweet) throw new Error("Not found");
  if(sweet.quantity<=0) throw new Error("Out of stock");
  return prisma.sweet.update({where:{id},data:{quantity:sweet.quantity-1}});
}

export function restockSweet(id:number,qty:number){
  return prisma.sweet.update({where:{id},data:{quantity:{increment:qty}}});
}
