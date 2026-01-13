import express, { Request, Response } from "express";
const dotenv = require("dotenv");

import { connectToDB } from "./utils/connectToDB";
import cors from "cors";
import cookieParser from "cookie-parser";

import userRouter from "./routes/user.router";
import adminLMSRouter from "./routes/lms/admin.router";
import generalLMSRouter from "./routes/lms/general.router";
import clientLMSRouter from "./routes/lms/client.router";
import { errorMiddleware } from "./middlewares/error.middleware";
import { authUser } from "./middlewares/authUser.middleware";
import { authAdmin } from "./middlewares/authAdmin.middleware";

dotenv.config();
const app = express();

const corsConfig = {
  credentials: true,
  origin: [
    "http://localhost:3000",
    "https://www.connext.social",
    "https://connetxus.vercel.app",
    "https://www.con-nect.social",
  ],
};

app.use(express.json());
app.use(cors(corsConfig));
app.use(cookieParser());

app.use("/api", userRouter);
app.use("/api/lms/admin", authUser, authAdmin, adminLMSRouter);
app.use("/api/lms/client", authUser, clientLMSRouter);
app.use("/api/lms/general", generalLMSRouter);

app.get("/", (req: Request, res: Response) => {
  return res.send("Connect Backend Up and Running!");
});

app.use(errorMiddleware);

app.listen(process.env.PORT, async () => {
  await connectToDB();
  console.log(`Server Running on ${process.env.PORT}`);
});

// Generate 32 random bytes
// const crypto = require("crypto");

// const secretBytes = crypto.randomBytes(32).slice(0, 10);

// console.log("Secret Bytes:", secretBytes);
// console.log("Secret Bytes (Hex):", secretBytes.toString("hex"));
