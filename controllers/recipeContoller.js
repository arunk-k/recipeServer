const Recipe = require('../models/recipeModel')

exports.allRecipes = async (req, res) => {
    try {
        const recipeList = await Recipe.find()
        res.status(200).json(recipeList)
    }
    catch (e) {
        res.status(500).json(e)
    }

}

exports.recipeDetails = async (req, res) => {
    try {
        const { rid } = req.params
        const recipeData = await Recipe.findById(rid)
        res.status(200).json(recipeData)
    }
    catch (e) {
        console.log(e);
        res.status(400).json(e)

    }
}

//admin

exports.addRecipe = async (req, res) => {
    try {
        const { name, ingredients, instructions, prepTimeMinutes, cookTimeMinutes, servings, difficulty, cuisine, caloriesPerServing, image, mealType } = req.body
        const existingRecipe = await Recipe.findOne({ name, cuisine })
        if (existingRecipe) {
            res.status(406).json("Recipe Already Exists")
        }
        else {
            const newRecipe = new Recipe({ name, ingredients, instructions, prepTimeMinutes, cookTimeMinutes, servings, difficulty, cuisine, caloriesPerServing, image, mealType })
            await newRecipe.save()
            res.status(200).json(newRecipe)
        }
    }
    catch (e) {
        console.log(e)
        res.status(400).json(e)
    }
}

exports.updateRecipe = async (req, res) => {

    try {
        const { rid } = req.params
        const { name, ingredients, instructions, prepTimeMinutes, cookTimeMinutes, servings, difficulty, cuisine, caloriesPerServing, image, mealType } = req.body
        const existingRecipe = await Recipe.findById(rid)
        if (existingRecipe) {
            const result = await Recipe.findByIdAndUpdate(rid, { name, ingredients, instructions, prepTimeMinutes, cookTimeMinutes, servings, difficulty, cuisine, caloriesPerServing, image, mealType })
            res.status(200).json(result)
        }
        else {
            const newRecipe = new Recipe({ name, ingredients, instructions, prepTimeMinutes, cookTimeMinutes, servings, difficulty, cuisine, caloriesPerServing, image, mealType })
            await newRecipe.save()
            res.status(406).json("Recipe Not Available!!")
        }
    }
    catch (e) {
        console.log(e)
        res.status(400).json(e)
    }
}

exports.deleteRecipe = async (req, res) => {

    try {
        const { rid } = req.params
        const oldRecipe = await Recipe.findByIdAndDelete(rid)
        res.status(200).json(oldRecipe)

    }
    catch (e) {
        console.log(e)
        res.status(400).json(e)
    }
}