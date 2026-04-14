import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import noteRoutes from "./Routes/noteRoutes.js";
import { connectDb } from "./config/db.js";
import rateLimiter from "./middlewear/rateLimiter.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

//Middlewear
app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);
app.use(express.json()); //allows you to send parse JSON bodies : res.body
app.use(rateLimiter);
//  Simple Custom Middleware
// app.use((req, res, next) => {
// console.log(`Req method is ${req.method}  Req URL is ${req.url}`);
// next();
// });

app.use("/api/notes", noteRoutes);
connectDb().then(() => {
  app.listen(PORT, () => {
    console.log("server statrtd on PORT:", PORT);
  });
});

//
