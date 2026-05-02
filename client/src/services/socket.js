import { io } from "socket.io-client";
export function createSocket() {
  return io("http://localhost:5000", { forceNew: true });
  //return io("https://your-app.onrender.com", { forceNew: true });
}
