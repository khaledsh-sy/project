const express = require("express");
const Router = express.Router();
const pathproduct = require("../database/controler/productcontoler");

Router.get("/getAll", pathproduct.getAllProducts);
Router.get("/getByName", pathproduct.getProductByName);
Router.post("/create", pathproduct.createProduct);
Router.put("/update/:id", pathproduct.updateProduct);
Router.delete("/delete/:id", pathproduct.deleteProduct);

module.exports = Router;
