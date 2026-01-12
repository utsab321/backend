const express= require('express');
const {addProduct, getAllProducts, getProductDetails, getProductsByCategory, updateProduct, deleteProduct, getFilteredProducts} = require("../controllers/productController");
const { updateCategory } = require('../controllers/categoryController');
const upload= require('../middleware/fileUpload');
const { checkLogin, isAdmin } = require('../middleware/authController');
const { productAddRules, validate } = require('../middleware/validationScript');


const router=  express.Router();

router.post('/product', checkLogin, isAdmin, upload.single('product_image'), productAddRules, validate, addProduct)
router.get('/product', getAllProducts)
router.get('/product/:id', getProductDetails)
router.get('/product/category/:categoryId', getProductsByCategory)
router.put('/product/:id', checkLogin, isAdmin, upload.single('product_image'), updateProduct)
router.delete('/product/:id', checkLogin, isAdmin, deleteProduct)
router.post('/filterproduct',getFilteredProducts)
// router.post('/product', upload.single('product_image'),addProduct);
// router.get('/getallproducts',getAllProducts)
// router.get('/getproductdetails/:id',getProductDetails)
// router.get('/product/category/:categoryId',getProductsByCategory)
// router.put('product/:id',upload.single('product_image'),updateProduct)
// router.delete('product/:id',deleteProduct)

module.exports =router;
