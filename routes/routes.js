const express = require('express')
const recipeController = require('../controllers/recipeContoller')
const savedRecipeController = require('../controllers/savedRecipeController')
const downloadController = require('../controllers/downloadController')
const userController = require('../controllers/userController')         
const testimonyController = require('../controllers/testimonyController')         

const jwtMiddle = require('../middlewares/jwtMiddleware')

const router = express.Router()

router.get('/allrecipes', recipeController.allRecipes)
router.get('/recipedetails/:rid', jwtMiddle, recipeController.recipeDetails)
router.post('/saverecipe', jwtMiddle, savedRecipeController.saveRecipe)
router.get('/savedrecipelist', jwtMiddle, savedRecipeController.savedRecipeList)
router.delete('/deleteSrecipe/:rid', jwtMiddle, savedRecipeController.removeSavedRecipe)
router.post('/addDownload/:rid', jwtMiddle, downloadController.addDownloadCount)
router.get('/getDownloads/:rid', jwtMiddle, downloadController.getDownloadCount)
router.get('/getDownloadlist', jwtMiddle, downloadController.getDownloadList)
router.post('/addtest', testimonyController.addTestimony)
router.get('/gettest', testimonyController.testimonyList)
router.get('/getrequests',jwtMiddle, testimonyController.requestList)
router.patch('/updaterequest/:tid',jwtMiddle, testimonyController.requestUpdation)
router.post('/addrecipe',jwtMiddle, recipeController.addRecipe)
router.put('/updaterecipe/:rid',jwtMiddle, recipeController.updateRecipe)
router.delete('/deleterecipe/:rid',jwtMiddle, recipeController.deleteRecipe)

router.post('/userreg', userController.regUsers)
router.post('/userlog', userController.loginUser)
router.patch('/updateProfile',jwtMiddle, userController.updateProfile)
router.get('/userlist', userController.userList)

module.exports = router