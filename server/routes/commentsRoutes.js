const express = require("express");
const Router = express.Router();
const pathcomments = require("../database/controler/commentsControle");

Router.get("/All", pathcomments.getAllComments);
Router.get("/one/:id", pathcomments.getCommentById);
Router.post("/", pathcomments.createComment);
Router.put("/:id", pathcomments.updateComment);
Router.delete("/:id", pathcomments.deleteComment);
module.exports = Router;