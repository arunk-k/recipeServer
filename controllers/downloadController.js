const Download = require('../models/downloadModel')

exports.addDownloadCount = async (req, res) => {

    try {
        const { rid } = req.params
        const {recipeName}=req.body
        const existingCount = await Download.findOne({ recipeId: rid })
        if (existingCount) {
            existingCount.count += 1
            await existingCount.save()
            res.status(200).json("Download Count Updated")
        }
        else {
            const newDownload = new Download({ recipeId: rid, count:1, recipeName})
            await newDownload.save()
            res.status(200).json(newDownload)
        }

    }
    catch (e) {
        console.log(e)
        res.status(400).json(e)
    }
}

exports.getDownloadCount = async (req, res) => {

    try {
        const { rid } = req.params
        const existingCount = await Download.findOne({ recipeId: rid})
        res.status(200).json(existingCount)
    }
    catch (e) {
        console.log(e)
        res.status(400).json(e)
    }
}

exports.getDownloadList = async (req, res) => {

    try {
        const downloadList = await Download.find()
        res.status(200).json(downloadList)
    }
    catch (e) {
        console.log(e)
        res.status(400).json(e)
    }
}


