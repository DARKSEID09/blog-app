const express = require("express");
const router = express.Router();

const {
    getPosts,
    getPostById,
    createPost,
    updatePost,
    deletePost
} = require("../controllers/postController");

// GET all posts
router.get("/", getPosts);

// GET single post
router.get("/:id", getPostById);

// CREATE post
router.post("/", createPost);

// UPDATE post
router.put("/:id", updatePost);

// DELETE post
router.delete("/:id", deletePost);

module.exports = router;