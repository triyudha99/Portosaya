const { findOrCreateRoom } = require('../roomManager');
const User = require('../models/user');

// Now expects req.body.socketId and req.io (set in route)
exports.findMatch = (req, res) => {
  const username = req.user.username;
  const socketId = req.body.socketId;
  const io = req.io;
  findOrCreateRoom(username, socketId, io);
  res.json({ status: 'ok' });
};

exports.setBetAndChoice = async (req, res) => {
  const { roomId } = req.params;
  const { choices } = req.body; // hanya choices, tanpa bet
  const userId = req.user.userId;
  const username = req.user.username;

  const room = rooms[roomId];
  if (!room) return res.status(404).json({ message: 'Room not found', roomId });

  // Jika room sudah selesai, selalu kembalikan hasil
  if (room.status === 'finished') {
    return res.status(200).json({
      dice: room.result,
      winner: room.winner,
      message: '🎉 Game finished',
      room,
      roomId
    });
  }

  // Validasi apakah user termasuk player di room ini
  if (userId !== room.player1 && userId !== room.player2) {
    return res.status(403).json({ message: 'You are not part of this room', roomId });
  }

  // Simpan pilihan user
  if (!room.choices) room.choices = {};
  room.choices[userId] = choices;

  // Cek jika dua pemain sudah submit
  if (
    [room.player1, room.player2].every(pid => room.choices[pid] && Array.isArray(room.choices[pid]) && room.choices[pid].length === 2)
  ) {
    const dice = Math.floor(Math.random() * 6) + 1;
    room.result = dice;
    room.status = 'finished';

    // Cek pemenang dan jumlah kecocokan
    let winner = null;
    const p1Choices = room.choices[room.player1];
    const p2Choices = room.choices[room.player2];
    const p1MatchCount = p1Choices.filter(num => num === dice).length;
    const p2MatchCount = p2Choices.filter(num => num === dice).length;
    if (p1MatchCount > 0 && p2MatchCount > 0) {
      winner = room.player1; // player1 menang jika dua-duanya cocok
    } else if (p1MatchCount > 0) {
      winner = room.player1;
    } else if (p2MatchCount > 0) {
      winner = room.player2;
    }
    room.winner = winner;
    room.matchCounts = {
      [room.player1]: p1MatchCount,
      [room.player2]: p2MatchCount
    };

    // Ambil username kedua pemain dari database
    let userMap = {};
    try {
      const UserModel = require('../models/user');
      const p1User = await UserModel.findById(room.player1).lean();
      const p2User = await UserModel.findById(room.player2).lean();
      userMap[room.player1] = p1User ? p1User.username : room.player1;
      userMap[room.player2] = p2User ? p2User.username : room.player2;
    } catch (e) {
      userMap[room.player1] = room.player1;
      userMap[room.player2] = room.player2;
    }

    // Cleanup user mapping
    delete userToRoom[room.player1];
    delete userToRoom[room.player2];

    return res.status(200).json({
      dice,
      winner,
      message: '🎉 Game finished',
      room,
      roomId,
      choices: room.choices,
      matchCounts: room.matchCounts,
      userMap
    });
  }

  return res.status(200).json({ message: 'Waiting for opponent to submit choices', roomId });
};
