const User = require('../models/userModel')
const jwt = require('jsonwebtoken')

exports.regUsers = async (req, res) => {

    try {
        const { email, username, password } = req.body
        const existingUser = await User.findOne({ email })
        if (existingUser) {
            res.status(406).json("User Already Exists!!")
        }
        else {
            const newUser = new User({ username, email, password, profile: "", userType: "user" })
            await newUser.save()
            res.status(201).json(newUser)
        }
    }

    catch (e) {
        console.log(e)
        res.status(400).json(e)

    }
}

exports.loginUser = async (req, res) => {
    try {
        const { email, password } = req.body
        const existingUser = await User.findOne({ email, password })
        if (existingUser) {
            const token = jwt.sign({ userId: existingUser._id }, process.env.SECRETKEY)
            res.status(201).json({ token, user: existingUser.username, profile: existingUser.profile, userType: existingUser.userType })

        }
        else
            res.status(406).json("Invalid Email or Password")
    }
    catch (e) {
        console.log(e)
        res.status(500).json(e)

    }
}

exports.updateProfile = async (req, res) => {
    try {
        const { profile } = req.body
        const userId = req.payload
        const userObj = await User.findById(userId)
        userObj.profile = profile
        await userObj.save()
        res.status(200).json(userObj)
    }
    catch (e) {
        console.log(e)
        res.status(500).json(e)
    }
}

exports.userList = async (req, res) => {
    try {
        const  userlist  = await  User.find({userType:'user'})
        res.status(200).json(userlist)
    }
    catch (e) {
        console.log(e)
        res.status(500).json(e)
    }
}

