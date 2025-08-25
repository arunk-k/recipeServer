const SavedRecipe = require('../models/savedRecipeModel')

exports.saveRecipe = async (req, res) => {

    try {
        const userId = req.payload
        const { recipeId, name, cuisine, image } = req.body
        const existingSavedRecipe = await SavedRecipe.findOne({ userId, recipeId })
        if (existingSavedRecipe) {
            return res.status(400).json({ message: "Recipe already saved." })
        }
        const newSavedRecipe = new SavedRecipe({ userId, recipeId, name, cuisine, image })

        await newSavedRecipe.save()

        res.status(201).json(newSavedRecipe)

    } catch (error) {
        console.error("Error saving recipe:", error)
        res.status(500).json({ message: "Server error", error })
    }
}

exports.savedRecipeList = async (req, res) => {
    try {
        const userId = req.payload

        const savedRecipes = await SavedRecipe.find({ userId })

        res.status(200).json(savedRecipes)

    } catch (error) {
        console.error("Error fetching saved recipes:", error)
        res.status(500).json({ message: "Server error", error })
    }
}

    exports.removeSavedRecipe=async(req,res)=>{
        try{
            const userId=req.payload
            const recipeList=await SavedRecipe.findOneAndDelete({userId})
            res.status(200).json(recipeList)
        }catch(e){
            console.log(e)
            res.status(400).json(e)
            
        }
    }



