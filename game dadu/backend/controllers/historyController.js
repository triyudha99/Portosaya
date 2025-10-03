const Game = require('../models/game');

exports.getHistory = async (req, res) => {
  try {
    const userId = req.user.userId; // pastikan ada middleware auth
    const history = await Game.find({ user: userId }).sort({ createdAt: -1 });
    res.json(history);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
exports.addHistory = async (req, res) => {
    try {
      const userId = req.user.userId;
      const { result, dice } = req.body;
      const game = new Game({ user: userId, result, dice });
      await game.save();
      res.status(201).json(game);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  };