const pathBreaches = require("../database/controler/breachesControle"); 
const express = require("express");
const Router = express.Router();    
Router.post("/", pathBreaches.fetchAndStoreBreaches);
module.exports = Router;