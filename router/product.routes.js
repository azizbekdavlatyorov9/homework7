const {Router} = require('express');
const { getAllProducts, addProduct, getOneProduct } = require('../controller/product.controller');


const productRouter = Router()
productRouter.get("/get_all_products", getAllProducts)
productRouter.post("/add_product", addProduct)
productRouter.get("/get_one_product/:id", getOneProduct)

module.exports = productRouter