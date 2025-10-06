const express = require("express");
const Router = express.Router();
const pathUsers = require("../database/controler/usersControle");
Router.get("/All", pathUsers.getAllUsers);
Router.get("/one", pathUsers.getUserByEmail);
Router.post("/register", pathUsers.createUser);
Router.post("/login", pathUsers.authentication);
module.exports = Router;