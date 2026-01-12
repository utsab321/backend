const express=require('express')
const { hello,hello1 } = require('../controllers/testcontoller')

const router= express.Router()
router.get('/hello',hello)
router.get('/hello1',hello1)

module.exports=router