const mongoose = require('mongoose')

const downloadSchema = mongoose.Schema({

    recipeId: {
        type: String,
        required: true
    },

    recipeName: {
        type: String,
        required: true
    },

    count: {
        type: Number,
        required: true
    },
})

module.exports = mongoose.model('Download', downloadSchema)