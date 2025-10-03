// Room manager dengan matchmaking sederhana
const waitingUsers = [];
const rooms = {}; // { roomId: [username1, username2] }
const User = require('./models/user');

// Now expects: username, socketId, io
async function findOrCreateRoom(username, socketId, io) {
  // Cari user yang menunggu selain diri sendiri
  const idx = waitingUsers.findIndex(u => u.username !== username);
  if (idx !== -1) {
    const opponentObj = waitingUsers.splice(idx, 1)[0];
    const opponent = opponentObj.username;
    const opponentSocketId = opponentObj.socketId;
    const roomId = Math.random().toString(36).substr(2, 8);
    rooms[roomId] = [username, opponent];
    // Ambil avatar dari database
    const [userDoc, opponentDoc] = await Promise.all([
      User.findOne({ username }).lean(),
      User.findOne({ username: opponent }).lean()
    ]);
    const userPayload = { username, avatar: userDoc && userDoc.avatar ? userDoc.avatar : null };
    const opponentPayload = { username: opponent, avatar: opponentDoc && opponentDoc.avatar ? opponentDoc.avatar : null };
    // Push event ke kedua user
    if (io) {
      io.to(socketId).emit('roomFound', { roomId, opponent: opponentPayload });
      io.to(opponentSocketId).emit('roomFound', { roomId, opponent: userPayload });
    }
    return { roomId, opponent: opponentPayload };
  } else if (!waitingUsers.some(u => u.username === username)) {
    waitingUsers.push({ username, socketId });
    return { waiting: true };
  } else {
    return { waiting: true };
  }
}

module.exports = {
  findOrCreateRoom: findOrCreateRoom,
  rooms,
}; 