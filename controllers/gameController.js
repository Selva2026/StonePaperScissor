
import Game from '../models/game.js';



export const saveGame = async (req, res) => {
  try {
    const game = new Game(req.body);
    const saved = await game.save();
    res.status(201).json(saved);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};
 

export const gameInfo =  async (req, res) => {
    const games = await Game.find().sort({ createdAt: -1 });
    res.json(games);
  }