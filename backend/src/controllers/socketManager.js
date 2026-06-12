import { Server } from "socket.io";

let connections={};
let messages={};
let timeOnline={};

export const connectToSocket = (server)=>{

    io.on("connection",(socket)=>{
        socket.on("join-call",(path)=>{
            if(connections[path]==undefined){  //connections is a dictionary in which we are going to store the address of the room and the users joined to that room.
                connections[path]=[]  //As in starting no one will be joined we will be creating a array for each room so that it can store the users id.
            }
            connections[path].push(socket.id)
            timeOnline[socket.id]=new Date()
            for(let a=0; a<connections[path].length; a++){
                io.to(connections[path][a]).emit("user-joined",socket.id,connections[path])
            }
            if(messages[path]!=undefined){
                for(let a=0; a<messages[path].length; ++a){
                    io.to(socket.id).emit("chat-message",messages[path][a]['data'],messages[path][a]['sender'],messages[path][a]['socket-id-sender'])
                }
            }
        })
        socket.on("signal",(toId,message)=>{
            io.to(toId).emit("signal",socket.id,message)
        })
        socket.on("chat-message",(data,sender)=>{
            
        })
        socket.on("disconnect",()=>{
            
        })
    });
    const io=new Server(server);
    return io;
}