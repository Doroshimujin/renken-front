// src/api/socket.ts (WEB VERSION)
import { io, Socket } from 'socket.io-client';

const SOCKET_URL = (
  process.env.REACT_APP_API_BASE_URL || 'http://localhost:10000'
).replace(/\/$/, '');

export const socket: Socket = io(SOCKET_URL, {
  transports: ['websocket'],
});
