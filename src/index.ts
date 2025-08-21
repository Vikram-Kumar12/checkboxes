/*
// message wala :
import express from "express";
import http from "http";
import { Server } from "socket.io";

const app = express(); // express server
const httpServer = http.createServer(app); // mount the express server on HTTP server
const io = new Server(); // soket.io server
io.attach(httpServer); // ab mera socket.io bhi http server pr run ho rha hai
// now mera both express and soket.io both run at port 8000
// har client ko 'socket' kaha jata hai. and har client ko ak unique 'id' assign karta hai websocket

const PORT = process.env.PORT ?? 8000;
app.use(express.static("./public"));

io.on("connection", (socket) => {
  console.log(`Socket connected :`, socket.id);
  setInterval(()=>{
    socket.emit("hello")
    socket.emit("hello ji")
    socket.emit("hello ji kaise ho")
  },2000)

  // chat wala ke liye
  socket.on("message", (msg) => {
    io.emit("server-message", msg);
  });
});
app.get("/", (req, res) => {
  res.json({ status: "success" });
});
httpServer.listen(PORT, () =>
  console.log(`Server is running at PORT: ${PORT}`)
);


// Checkbox wala :
import express from "express";
import http from "http";
import { Server } from "socket.io";

const app = express(); // express server
const httpServer = http.createServer(app); // mount the express server on HTTP server
const io = new Server(); // soket.io server
io.attach(httpServer); // ab mera socket.io bhi http server pr run ho rha hai
// now mera both express and soket.io both run at port 8000
// har client ko 'socket' kaha jata hai. and har client ko ak unique 'id' assign karta hai websocket

const PORT = process.env.PORT ?? 8000;
app.use(express.static("./public"));

const state = new Array(400).fill(false)

io.on("connection", (socket) => {
  console.log(`Socket connected :`, socket.id);

  socket.on("checkbox-update", (data) => {
    state[data.index] = data.value;
    io.emit("checkbox-update", data);
  });
});

app.get('/state',(req,res)=>{
  res.json({
    state
  })
})

app.get("/", (req, res) => {
  res.json({ status: "success" });
});

httpServer.listen(PORT, () =>
  console.log(`Server is running at PORT: ${PORT}`)
);
*/

// Practice part :
/*
//  1. Message wala
import express from "express";
import http from "http";
import { Server } from "socket.io";

const app = express();
const httpServer = http.createServer(app);
const io = new Server();
io.attach(httpServer) 

const PORT = process.env.PORT ?? 8000;
app.use(express.static("./public"));

io.on("connection", (socket) => {
  console.log(`Socket io server started. Socket ID:`, socket.id);
  socket.on('message',(msg)=>{
    io.emit('server-msg',msg)
  })
});

app.get("/", (req, res) => {
  res.json({
    success: true,
  });
});

httpServer.listen(PORT, () => {
  console.log(`Server listening at port:`, PORT);
});

// 2. checkbox wala:
*/
import express from 'express'
import http from 'http'
import {Server} from 'socket.io'

const app = express();
const httpServer = http.createServer(app)
const io = new Server()
io.attach(httpServer)

const PORT = 8000;
app.use(express.static('./public'))

const state = new Array(10000).fill(false)
io.on('connection',(socket)=>{
  console.log(`Socket server started! :`,socket.id);
  socket.on('checkbox-update',(data)=>{
    state[data.index] = data.value;
    io.emit('checkbox-update', data)
  })
})

app.get('/state',(req,res)=>{
  res.json({state})
})

app.get('/',(req,res)=>{
  res.json({
    status:true,
  })
})
httpServer.listen(PORT,()=>console.log(`Server satrted at port :`,PORT))

/*
folder name: SocketIo , inside its:
folder: dist
folder: node_modules
folder: public -> index.html -> frontend code
folder: src -> inside.ts and my backend code
file: package.json
file: tsconfig
*/
