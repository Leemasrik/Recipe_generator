import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import axios from 'axios';
import authRoutes from "./routes/authRoutes.js";
import favoritesRoutes from "./routes/favoritesRoutes.js";


dotenv.config();

const app=express();
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/favourites", favoritesRoutes);




app.get("/api/recipes",async(req,res)=>{
    try{
        const {ingredients}=req.query;
        const response=await axios.get(
            `https://api.spoonacular.com/recipes/findByIngredients`,
             {
                params:{
                    ingredients:ingredients,
                    number:5,
                    apiKey:process.env.SPOONACULAR_API_KEY,
                },
             }
        );
        res.json(response.data);

    }
    catch(error){

        res.status(500).json({error:"error fetchinf recipes"});
    }
});
app.get("/api/recipes/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const response = await axios.get(
      `https://api.spoonacular.com/recipes/${id}/information`,
      {
        params: {
          apiKey: process.env.SPOONACULAR_API_KEY,
        },
      }
    );
    res.json(response.data);
     } catch (error) {
    res.status(500).json({ error: "Error fetching recipe details" });
  }
});


mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB connected successfully"))
.catch((err) => console.error("❌ MongoDB connection error:", err));


const PORT=process.env.port || 5000;
app.listen(PORT,()=>console.log(`Server running on port ${PORT}`));
