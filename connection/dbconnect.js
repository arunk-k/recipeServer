const mongoose = require('mongoose')

mongoose.connect(process.env.DATABASE).then(res => console.log("server Connected to DB")).catch(e => console.log(e))