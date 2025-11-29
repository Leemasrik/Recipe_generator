import express from "express";
import Favorite from "../models/favourites.js";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();
const router = express.Router();

// Middleware to verify JWT
const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1]; // Bearer <token>
  if (!token) return res.status(401).json({ message: "No token provided" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;
    next();
  } catch (err) {
    res.status(401).json({ message: "Invalid token" });
  }
};

// Add favorite
router.post("/", verifyToken, async (req, res) => {
  try {
    const { recipeId, title, image } = req.body;
    const existing = await Favorite.findOne({ userId: req.userId, recipeId });
    if (existing) return res.status(400).json({ message: "Already favorited" });

    const favorite = new Favorite({ userId: req.userId, recipeId, title, image });
    await favorite.save();
    res.status(201).json(favorite);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get user's favorites
router.get("/", verifyToken, async (req, res) => {
  try {
    const favorites = await Favorite.find({ userId: req.userId });
    res.json(favorites);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Remove favorite
router.delete("/:recipeId", verifyToken, async (req, res) => {
  try {
    const { recipeId } = req.params;
    await Favorite.findOneAndDelete({ userId: req.userId, recipeId });
    res.json({ message: "Removed from favorites" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
