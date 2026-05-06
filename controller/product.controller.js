// const { read_file, write_file } = require("../fs/file-manager")
// const { v4 } = require("uuid")

// const getAllProducts = async (req, res) => {

//   const products = read_file("products.json")

//   res.render("index", {products})
// }

// const addProduct = async (req, res) => {
//   const { title, price, description} = req.body

//   const products = read_file("products.json")

//   products.push({
//     id: v4(),
//     title,
//     price,
//     description
//   })

//   write_file("products.json", products)

//   res.status(301).redirect("http://localhost:4001/get_all_products")
// }

// const getOneProduct = async (req, res) => {
//   const {id} = req.params

//   const products = read_file("products.json")
//   const foundedProduct = products.find((item) => item.id === id)

//   if(!foundedProduct) {
//     return res.status(404).render("notfound")

//   }
//   res.render("details", {foundedProduct})
// }


// const updateProduct = async (req, res) => {
//   const {id} = req.params
//   const { title, price, description} = req.body

//   const products = read_file("products.json")
//   const foundedProduct = products.find((item) => item.id === id)

//   if(!foundedProduct) {
//     return res.status(404).render("notfound")
//   }

//   products.forEach((item) => {
//     if(item.id === id) {
//       item.title = title ? title : item.title
//       item.price = price ? price : item.price
//       item.description = description ? description : item.description
//     }
//   })

//   write_file("products.json", products)

//   res.status(301).redirect("http://localhost:4001/get_all_products")
// }
// const deleteProduct = async (req, res) => {
//   const {id} = req.params

//   const products = read_file("products.json")
//   const foundedProduct = products.find((item) => item.id === id)

//   if(!foundedProduct) {
//     return res.status(404).render("notfound")
//   }

//   products.forEach((item, idx) => {
//     if(item.id === id) {
//       products.splice(idx, 1)
//     }
//   })

//   write_file("products.json", products)
//   res.status(301).redirect("http://localhost:4001/get_all_products")
// }
// module.exports = {
//   getAllProducts,
//   addProduct,
//   getOneProduct,
//   updateProduct,
//   deleteProduct
// }