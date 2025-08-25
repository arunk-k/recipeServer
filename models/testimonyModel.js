const mongoose = require('mongoose')

const testimonySchema = mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true
    },

    testimony: {
        type: String,
        required: true
    },

    status: {
        type: String,
    },

})

module.exports = mongoose.model('Testimony', testimonySchema)