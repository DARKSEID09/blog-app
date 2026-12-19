const express = require("express");
const router = express.Router();

const {
    getComments,
    createComment,
    deleteComment
} = require("../controllers/commentController");

// GET comments for a particular post
router.get("/:postId", getComments);

// CREATE a comment
router.post("/:postId", createComment);

// DELETE a comment
router.delete("/:id", deleteComment);

module.exports = router;