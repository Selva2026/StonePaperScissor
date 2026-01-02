import express from "express";
import cors from "cors";
import gameRoutes from "./routers/gameRouter.js";
import dotenv from 'dotenv';
import { connectDb } from "./config/Db.js";


dotenv.config();

const PORT = 5001 || process.env.PORT; 

const app = express();
app.use(cors({
    origin: "*"
  }));
app.use(express.json());

connectDb();



app.use("/api/games", gameRoutes);

app.listen(PORT, () => console.log("Backend running on ", PORT));
