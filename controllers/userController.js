const UserModel = require('../models/userModel')
const TokenModel = require('../models/tokenModel')
const bcrypt = require('bcrypt')
const crypto = require('crypto')
const { emailSender } = require('../middleware/emailSender')
const { error } = require('console')
const saltRound = 10
const jwt = require('jsonwebtoken')
//register
exports.register = async(req, res) =>{
    const {username,email,password}=req.body
    //  check if username is available or not

    let userNameExists= await UserModel.findOne({username})
    if(userNameExists){
        return res.status(400).json({error:"Username not available"})
    }

    //  check if  email is already registered
    let emailExists= await UserModel.findOne({email})
    if(emailExists){
        return res.status(400).json({error:"Email already registered"})
    }
    // encrypt password
    let salt= await bcrypt.genSalt(saltRound)
    console.log(salt)
    let hashpassword = await bcrypt.hash(password, salt)
    //add user
     let userToRegister = await UserModel.create({
        username,
        email,
        password:hashpassword
    })
    if(!userToRegister){
        return res.status(400).json({error:"Failed to register"})
    }
    
//generate verification token
    const tokenObj  = await TokenModel.create({
        token: crypto.randomBytes(16).toString('hex'),
        user:userToRegister._id
    })
console.log(tokenObj)
    // and send it in email
   res.send({
        user: userToRegister,
        message:"User registered succesfully",
        success:true
    })
    const URL = `http://localhost:5173/verify/${tokenObj.token}`

    emailSender({
        from:'utsabp25@gmail.com',
        to: email,
        subject: 'Verification email',
        text:`Click on following link to verify.${URL}`,
        html:`<a href='${URL}'><button> Verify Now</button></a>`,

    }
    )
    res.send({
        user: userToRegister,
        message:'USer register successfully',
        success: true
    })

   

    // 
    // // generate verification token and send it in email


    // add user
    // send message to user

    
}
// verify account
exports.verifyAccount  = async (req,res) =>{
    // check if token is valid or not
    let tokenObj = await TokenModel.findOne({token: req.params.token})
    if(!tokenObj){
        return res.status(400).json({error:'Invalid token or token may have expired'})

    }
    //  find user association with token
    let userToVerify = await UserModel.findById(tokenObj.user)
    if(!userToVerify){
        return res.status(400).json({error:'User not found'})
    }
    // check if user is already verified
     if(userToVerify.isVerified){
        return res.status(400).json({error:'User already verified'})
     }
      //verify user & save
     userToVerify.isVerified =true
     userToVerify = await userToVerify.save()
     if(!userToVerify){
        return res.status(400).json({error:'Failed to verify'})
     }
    //  send message to user
     res.send({message:"User verified successfully"})
}

// resends verification
exports.resendVerification = async(req, res) => {

    //check if email is registered or not
    let user = await UserModel.findOne({ email: req.body.email })
    if (!user) {
        return res.status(400).json({ error: "Email not registered" })
    }

    //check if user is already verified
    if (user.isVerified) {
        return res.status(400).json({ error: "User already verified" })
    }

    //generate verification token
    const tokenObj = await TokenModel.create({
        token: crypto.randomBytes(16).toString('hex'),
        user: user._id
    })

    //send token in email
    const URL = `http://localhost:5173/verify/${tokenObj.token}`
    emailSender({
        from: 'noreply@something.com',
        to: user.email,
        subject: "Verify your email",
        text: `Click the link to verify your email: ${URL}`,
        html: `<a href="${URL}"><button>Verified</button></a>`,
    })
    .then(() => {
        console.log("Email sent successfully");
    })

    //send msg to user
    res.send({
        user,
        message: "Verification email sent successfully",
        success: true
    })
} 

//find all users
//find user details
//update user
//delete user
// Get all users
exports.getAllUsers = async (req, res) => {
    let users =await UserModel.find()
        if(!users){
            return res.status(400).json({error:"Something went wrong"})
        }
  
    res.send(users)
    }

// Get single user details
exports.getUserDetails = async (req, res) => {
   let users =await UserModel.findById(req.params.id)
        if(!users){
            return res.status(400).json({error:"Something went wrong"})
        }
  
    res.send(users)
    }
    // try {
    //     const user = await UserModel.findById(req.params.id).select("-password");
    //     if (!user) {
    //         return res.status(404).json({ error: "User not found" });
    //     }
    //     res.json({ success: true, user });
    // } catch (err) {
    //     res.status(500).json({ error: err.message });
    // }


// Update user (username, email, password)
exports.updateUser = async (req, res) => {
    let user = await UserModel.findByIdAndUpdate(req.params.id,{
     role:req.body.role,
     isVerified:req.body.verify 
    },{new:true})
    if(!user){
        return res.status(400),json({error:"Something went wrong:"})
    }
    res.send(user)}
//     try {
//         const { username, email, password } = req.body;
//         let updatedData = {};

//         if (username) updatedData.username = username;
//         if (email) updatedData.email = email;
//         if (password) {
//             const salt = await bcrypt.genSalt(saltRound);
//             updatedData.password = await bcrypt.hash(password, salt);
//         }

//         const updatedUser = await UserModel.findByIdAndUpdate(
//             req.params.id,
//             updatedData,
//             { new: true }
//         ).select("-password");

//         if (!updatedUser) {
//             return res.status(404).json({ error: "User not found" });
//         }

//         res.json({ success: true, user: updatedUser });
//     } catch (err) {
//         res.status(500).json({ error: err.message });
//     }
// };

// Delete user
exports.deleteUser = async (req, res) => {
    let deletedUser = await UserModel.findByIdAndDelete(req.params.id)
        if(!deletedUser){
            return res.status(400).json({error:"User not found"})
        }
        res.send({
            message:"User delated succesfully",
            deletedUser,
            success:true
        })


    }

    // login, authentication and authorization
    // jsonwebtoken
    //
//     try {
//         const deletedUser = await UserModel.findByIdAndDelete(req.params.id);
//         if (!deletedUser) {
//             return res.status(404).json({ error: "User not found" });
//         }
//         res.json({ success: true, message: "User deleted successfully" });
//     } catch (err) {
//         res.status(500).json({ error: err.message });
//     }
// };
// forget password
exports.forgetPassword = async(req , res) =>{
    // check if email is registerd or not
    let user = await UserModel.findOne({email:req.body.email})
    if(!user){
        return res.status(400).json({error:"Emaill not registered"})
    }
    // generate token to reset password
    let tokenObj =await TokenModel.create({
        token:crypto.randomBytes(24).toString('hex'),
        user:user._id
    })
    if(!tokenObj){
         return res.status(400).json({error:"Something went wrong"})
    }
    // send token in email
    const URL=`http://localhost:5173/resetpassword/${tokenObj.token}`
    emailSender({
        from:'no-reply@sometthing.com',
        to:req.body.email,
        subject:"Passord reset Email",
        text:"Click on the following to reset your password",
        html:`<a href='${URL}'><button>Reset Password</button></a>`
    })
    res.send({message:"Password reset link has been set to your email:"})
    // send token in email
    // send mesage to clear
}
// reset password
exports.resetPassword = async (req,res)=>{
    // check if token is valid or not
    let tokenObj= await TokenModel.findOne({token:req.params.token})
    if(!tokenObj){
        return res.status(400).json({error:"Invalid token or token may have expired"})
    }
    // find user
    let user = await UserModel.findById(tokenObj.user)
    if(!user){
        return res.status(400).json({error:'User not found'})

    }
    // encrypt password
    let salt= await bcrypt.genSalt(saltRound)
    let hashedpassword = await bcrypt.hash(req.body.password,salt)
    user.password = hashedpassword
    user= await user.save()
    if(!user){
        return res.status(400).json({error:"Something went wrong"})
    }
    res.send({message:"Password reset successful"})
    

}

// login
exports.login = async(req, res)=>{

    // check if email is register
    const{email,password}= req.body
    let user = await UserModel.findOne({email})
    if(!user){
        return res.status(400).json({error:"Email not registered"})
    }

    // check if password is matched
    let passwordMatched = await bcrypt.compare(password,user.password)
    if(!passwordMatched){
        return res.status(400).json({error:"Invalid email andpassword"})
    }
       // check if user is verified
    if(!user.isVerified){
        return res.status(400).json({error:"User not verified"})
    }
 
    // generate login token
    let token= jwt.sign({
        username: user.username,
        email: email,
        role: user.role,
        _id: user._id

    },process.env.JWT_SECRET,{expiresIn :'24h'})
    // send login/message token to frontend
    res.send({token,message:"Login successful",user: {_id:user._id, username:user.username, role:user.role, email:user.email}})
}