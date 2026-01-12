const CategoryModel = require('../models/categoryModel')

// create category
exports.addCategory = async (request, response) => {
    let CategoryExists = await CategoryModel.findOne({ category_name: request.body.category_name })
    if (CategoryExists) {
        return response.status(400).json({ message: "Category already exists" })
    }
    let CategoryToAdd = new CategoryModel({
        category_name: request.body.category_name
    })
    CategoryToAdd = await CategoryToAdd.save()

    if (!CategoryToAdd) {
        return response.status(400).json({ error: " Something went wrong.Category not added" })
    }
    response.send(CategoryToAdd)
}
/**?Get all categories
 * 
 * 
 */
exports.getAllCategories = async (request, response) => {
    let categories = await CategoryModel.findById()
    if (!categories) {
        return response.status(400).json({ error: "No categories found" })
    }
    response.send(categories)
}

exports.getCategoryDetails = async (request, response) => {
    let category = await CategoryModel.findById(request.params.id)
    if (!category) {
        return response.status(400).json({ error: "Category not found" })
    }
    response.send(category)
}
//update category
exports.updateCategory = async (request, response) => {
    let categoryToUpdate = await CategoryModel.findByIdAndUpdate(request.params.id, {
        category_name: request.body.category_name
    }, { new: true })
    if (!categoryToUpdate) {
        return response.status(400).json({ error: "Category not found" })
    }
    response.send(categoryToUpdate)
}//
//delete category
// exports.deleteCategory = (request, response) => {
//     CategoryModel.findByIdAndDelete(request.params.id)
//     .then((deleteCategory)=>{
//         if(!deleteCategory){
//             return response.status(400).json({error:"Category not found"})
//         }
//         response.send({message:"Category deleted successfully",deleteCategory})
    
// })
// .catch((error) => response.status(500).json({error:error.message}))
// }

exports.deleteCategory =async(req, res) =>{
    try{
    let deleteCategory = await CategoryModel.findByIdAndDelete(req.params.id)
    if(!deleteCategory){
        return res.status(400).json({error:"Category not found"})
        }
        res.send({message:"Category deleted successfully",deleteCategory})
    }

    catch(error) {
         response.status(500).json({error:error.message})
}
}



//
// request.body : data qis passed using body of aforrm
// request.params: data is passed using url/profile/id
// request.query: data is passed using url/profile?id=1&name=abc
// response.send(obj):return obj ,obj =number string
// response.json(json_obj)
// status(status_code)-> optional
// default(200)->ok
// ?//C CREATE -
// i) Model.create(obj)
// let document = new model({obj})
// ii) document.save()
//  i)  await Model.create(obj)
// let document = new model({obj})
// ii)  await document.save()
//
// Retrieve-
// Model.find()- returns all documents
// Model.find(filterobj)- returns all documents thta mathches filter
// Model.findbyId(id)- returns  document with given id
// Model.findOne(filterobj)- returns first document that matches filter
