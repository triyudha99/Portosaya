const rooms = {}; // { roomId: { dice: null, guesses: { username: [guess1, guess2] }, users: [username1, username2] } }

module.exports = (io) => {
  io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    socket.on('joinRoom', ({ roomId, username }) => {
      const normUsername = (username || '').toLowerCase().trim();
      socket.join(roomId);
      console.log('User', normUsername, 'joined room', roomId); // DEBUG
      if (!rooms[roomId]) {
        rooms[roomId] = { dice: null, guesses: {}, users: [] };
      }
      // Tambahkan username ke users jika belum ada
      if (normUsername && !rooms[roomId].users.includes(normUsername)) {
        rooms[roomId].users.push(normUsername);
      }
      // Simpan username di socket agar bisa dihapus saat disconnect
      socket.data = socket.data || {};
      socket.data.roomId = roomId;
      socket.data.username = normUsername;
      // Kirim state awal ke semua user di room
      io.to(roomId).emit('gameState', rooms[roomId]);
      io.to(roomId).emit('roomInfo', { users: rooms[roomId].users });
      socket.to(roomId).emit('message', 'A new player has joined the room');
    });

    socket.on('rollDice', ({ roomId, username }) => {
      if (rooms[roomId]) {
        // Backend mengacak 2 angka dadu (1-6)
        const dice = [
          Math.floor(Math.random() * 6) + 1,
          Math.floor(Math.random() * 6) + 1
        ];
        rooms[roomId].dice = dice;
        rooms[roomId].guesses = {}; // reset tebakan setiap kali dadu di-roll
        io.to(roomId).emit('gameState', rooms[roomId]);
      }
    });

    socket.on('submitGuess', ({ roomId, guess, username }) => {
      let normUsername = (username || socket.data?.username || '').toLowerCase().trim();
      if (!normUsername) {
        normUsername = socket.id; // fallback, tapi log error
        console.error('Username kosong pada submitGuess, fallback ke socket.id:', socket.id);
      }
      if (rooms[roomId]) {
        rooms[roomId].guesses[normUsername] = guess; // guess: [angka1, angka2], keyed by username
        console.log('Guesses for room', roomId, rooms[roomId].guesses); // Debug log
        io.to(roomId).emit('gameState', rooms[roomId]);
      }
    });

    // === REMATCH FEATURE ===
    socket.on('requestRematch', ({ roomId, username }) => {
      // Kirim event ke lawan (selain pengirim)
      const normUsername = (username || '').toLowerCase().trim();
      const users = rooms[roomId]?.users || [];
      users.forEach(user => {
        if (user !== normUsername) {
          // Cari socket lawan
          for (let [id, s] of io.of('/').sockets) {
            if (s.data && s.data.roomId === roomId && s.data.username === user) {
              s.emit('rematchRequested', { from: normUsername });
            }
          }
        }
      });
    });

    socket.on('rematchAccepted', ({ roomId, username }) => {
      // Reset state game dan broadcast ke room
      if (rooms[roomId]) {
        rooms[roomId].dice = null;
        rooms[roomId].guesses = {};
        io.to(roomId).emit('rematchStart');
        io.to(roomId).emit('gameState', rooms[roomId]);
      }
    });

    socket.on('rematchDeclined', ({ roomId, username }) => {
      // Bisa diabaikan atau log saja
      console.log('Rematch declined by', username, 'in room', roomId);
    });

    // === CHAT FEATURE ===
    socket.on('chatMessage', (msg) => {
      const { roomId } = msg;
      if (roomId) {
        console.log('Chat message to room', roomId, ':', msg); // DEBUG
        io.to(roomId).emit('chatMessage', msg);
      }
    });

    socket.on('disconnect', () => {
      // Hapus user dari guesses dan users di semua room
      Object.keys(rooms).forEach(roomId => {
        if (socket.data && rooms[roomId].guesses[socket.data.username]) {
          delete rooms[roomId].guesses[socket.data.username];
          io.to(roomId).emit('gameState', rooms[roomId]);
        }
        if (socket.data && rooms[roomId].users) {
          const idx = rooms[roomId].users.indexOf(socket.data.username);
          if (idx !== -1) {
            rooms[roomId].users.splice(idx, 1);
            io.to(roomId).emit('roomInfo', { users: rooms[roomId].users });
          }
        }
      });
      console.log('User disconnected:', socket.id);
    });
  });
};