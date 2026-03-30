const express = require("express");
const path = require("path");
const app = express();

const { Server } = require("socket.io");
const server = require("http").createServer(app);

async function main() {
  const io = new Server(server, {
    connectionStateRecovery: {},
    cors: {
      origin: "*",
    },
  });

  app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend/index.html"));
  });

  io.on("connection", (socket) => {
    console.log("user connected");

    socket.on("joinRoom", (roomName) => {
      socket.join(roomName);
      console.log(`user joins ${roomName}`);

      socket.to(roomName).emit("message", "new user joins the room");
    });

    socket.on("message", ({ roomName, text }) => {
      io.to(roomName).emit("message", `${socket.id.substr(0, 2)}: ${text}`);
    });

    socket.on("leaveRoom", (roomName) => {
      socket.leave(roomName);
      console.log(`user leaves ${roomName}`);
      socket.to(roomName).emit("message", "a user left");
    });

    socket.on("disconnect", () => {
      console.log("user disconnect");
    });

    //   socket.on("chat", (msg) => {
    //     console.log("message: " + msg);
    //     io.emit("chat", `${socket.id.slice(0, 2)}: ${msg}`);
    //   });

    //   socket.join("someone room");
  });

  server.listen(8000, () => {
    console.log("server is currently running at port 8000");
  });
}
main();

// const { createServer } = require("http");

// const express = require("express");

// const app = express();
// const server = createServer(app);
// const io = require("socket.io")(server, {
//   cors: {
//     origin: "*",
//   },
// });

// io.on("connection", (socket) => {
//   console.log("user connected");

//   socket.on("chat", (msg) => {
//     console.log("message: " + msg);
//     io.emit("chat", `${socket.id.slice(0, 2)}: ${msg}`);
//   });

//   socket.on("disconnect", () => {
//     console.log("user disconnect");
//   });
// });
// server.listen(3000, () => {
//   console.log("server is currently running at port 3000");
// });
