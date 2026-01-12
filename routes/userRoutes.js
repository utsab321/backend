const {register, verifyAccount, getAllUsers, getUserDetails, updateUser, deleteUser, forgetPassword, resetPassword, logine, resendVerification, login} = require('../controllers/userController')
const router =require('express').Router()

router.post('/register',register)
router.get('/verify/:token', verifyAccount)

router.get('/getallusers', getAllUsers);         // Get all users
router.get('/getuserdetails/:id', getUserDetails);   // Get single user
router.put("/updateuser/:id", updateUser);       // Update user
router.delete("/deleteuser/:id", deleteUser);    
router.post("/forgetpassword",forgetPassword)
router.post('/resendverification/:token',resendVerification)
router.post("/resetpassword/:token",resetPassword)
router.post('/login', login)
module.exports = router