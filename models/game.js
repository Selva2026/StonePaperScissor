import mongoose from "mongoose";

const GameSchema = new mongoose.Schema({
  player1: String,
  player2: String,
  rounds: [
    {
      p1Move: String,
      p2Move: String,
      winner: String
    }
  ],
  winner: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model("Game", GameSchema);
