import dotenv from 'dotenv';
dotenv.config()
import express from "express";

import { createServer } from "http";
import { Server } from "socket.io";

const app = express();
const httpServer = createServer(app);
console.log("connecting....")
const io = new Server(httpServer, { 
    cors: {
    origin: ["http://localhost:5173"]
  }
 });

console.log("still connecting....")
io.on("connection", (socket) => {
    console.log(socket.id);
    
});


const port=process.env.PORT||3000
httpServer.listen(port ,()=>{
    console.log(`Socket connection connected successfully with ${port}`)
});