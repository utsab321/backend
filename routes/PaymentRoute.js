const { processPayment, sendStripeAPI } = require('../controllers/paymentcontroller')


const router = require('express').Router()

router.post('/processpayment', processPayment)
router.get('/getstripeapi', sendStripeAPI)
module.exports = router