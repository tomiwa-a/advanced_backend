import { Router } from "express";
import { getAllPhotos, getSinglePhoto, sendMessage } from "./redis.controller";

const router: Router = Router();

router.get("/", getAllPhotos);
router.get("/:id", getSinglePhoto);

router.post("/", sendMessage);

export default router;
