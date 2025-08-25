const jwt = require('jsonwebtoken')

const jwtMiddleware = async (req,res,next) => {

    try {
        const token = req.headers.authorization.split(" ")[1]
        try {
            const verifiedData = jwt.verify(token, process.env.SECRETKEY)
            console.log(verifiedData)
            req.payload = verifiedData.userId
            next()
        }
        catch (e) {
            console.log(e)
            res.status(406).json(e)

        }
    } catch (e) {
        console.log(e)
        res.status(406).json(e)
    }
}

module.exports = jwtMiddleware