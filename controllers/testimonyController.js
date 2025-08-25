const Testimony = require('../models/testimonyModel')

exports.addTestimony = async (req, res) => {

    try {
        const { name, email, testimony } = req.body
        const existing = await Testimony.findOne({ email, status: "approved" })
        if (existing) {
            res.status(200).json("Already Exisits!!")
        }
        else {
            const newTestimony = new Testimony({ name, email, testimony, status: "pending" })
            await newTestimony.save()
            res.status(200).json(newTestimony)
        }

    }
    catch (e) {
        console.log(e)
        res.status(400).json(e)
    }
}

exports.testimonyList = async (req, res) => {

    try {
        const testimonyList = await Testimony.find({ status: "approved" })
        res.status(200).json(testimonyList)
    }
    catch (e) {
        console.log(e)
        res.status(400).json(e)
    }
}

//admin

exports.requestList = async (req, res) => {
    try {
        const requestList = await Testimony.find()
        res.status(200).json(requestList)
    }
    catch (e) {
        console.log(e)
        res.status(400).json(e)
    }

}

exports.requestUpdation = async (req, res) => {
    try {
        const { tid } = req.params
        const { status } = req.body
        const request = await Testimony.findById(tid)
        request.status = status
        await request.save()
        res.status(200).json(request)
    }
    catch (e) {
        console.log(e)
        res.status(400).json(e)
    }

}

