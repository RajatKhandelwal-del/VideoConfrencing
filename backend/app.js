import express from "express";
import {createServer} from "node:http";
import httpStatus from "http-status";

import { connectToSocket } from "./src/controllers/socketManager.js";

import mongoose from "mongoose";

import cors from "cors";
import userRoutes from "./src/routes/user.routes.js"

const MONGO_URL = "mongodb+srv://rajatkhandelwal2310_db_user:%2323102006Rajat@cluster0.mnpy8us.mongodb.net/";

main()
  .then(() => {
    console.log("connected to db");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(MONGO_URL);
}

const app=express();
const server=createServer(app);
const io=connectToSocket(server); //control manager for all the socket.io operations

app.set("port", process.env.PORT || 8080)
app.use(cors());
app.use(express.json({limit:"40kb"}));
app.use(express.urlencoded({limit:"40kb"}));

app.use("/api/v1/users", userRoutes);

app.get("/home",(req,res)=>{
    return res.json({"hello":"world"})
})

server.listen(app.get("port"), () => {
  console.log("Listning to 8080");
});