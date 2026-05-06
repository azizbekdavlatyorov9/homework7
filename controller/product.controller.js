const { read_file, write_file } = require("../fs/file-manager")
const { v4 } = require("uuid")

const getAllProducts = async (req, res) => {

  const products = read_file("products.json")

  res.render("index", {products})
}

const addProduct = async (req, res) => {
  const { title, price, description} = req.body

  const products = read_file("products.json")

  products.push({
    id: v4(),
    title,
    price,
    description
  })

  write_file("products.json", products)

  res.status(301).redirect("http://localhost:4001/get_all_products")
}

const getOneProduct = async (req, res) => {
  const {id} = req.params

  const products = read_file("products.json")
  const foundedProduct = products.find((item) => item.id === id)

  if(!foundProduct) {
    return res.status(404).render("<h1>404 Not found</h1>")

  }
  res.render("details", {foundedProduct})
}
module.exports = {
  getAllProducts,
  addProduct,
  getOneProduct
}