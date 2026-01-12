const { addCategory, getAllCategories, updateCategory, getCategoryDetails, deleteCategory } = require("../controllers/categoryController")

const express =require('express');
const { route } = require("./testRoutes");
const router = express.Router();

// router.post('/addcategory',addCategory)
// router.get('/getallcategories',getAllCategories)
// router.get('/getcategorydetails/:id', getCategoryDetails)
// router.put('/updatecategory/:id',updateCategory)
// router.delete('/deletecategory/:id',deleteCategory)
router.post('/category',addCategory)
router.get('/category',getAllCategories)
router.get('/category/:id',getCategoryDetails)
router.put('/category/:id',updateCategory)
router.delete('/category/:id',deleteCategory)

module.exports =router;