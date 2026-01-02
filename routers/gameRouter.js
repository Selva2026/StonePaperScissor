import express from "express";
import { saveGame, gameInfo } from "../controllers/gameController.js";


const router = express.Router();

router.post("/", saveGame);

router.get("/", gameInfo);

export default router;
