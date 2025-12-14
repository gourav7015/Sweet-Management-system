import { Router } from "express";
import { auth, admin } from "../middleware/auth.js";
import { list,create,update,remove,purchase,restock } from "./sweets.controller.js";

const router = Router();

router.get("/",auth,list);
router.get("/search",auth,list);
router.post("/",auth,admin,create);
router.put("/:id",auth,admin,update);
router.delete("/:id",auth,admin,remove);
router.post("/:id/purchase",auth,purchase);
router.post("/:id/restock",auth,admin,restock);

export default router;
