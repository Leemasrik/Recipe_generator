import mongoose from "mongoose";

const favoriteSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  recipeId: { type: Number, required: true }, // Spoonacular recipe ID
  title: { type: String, required: true },
  image: { type: String },
});

const Favorite = mongoose.model("Favorite", favoriteSchema);
export default Favorite;
