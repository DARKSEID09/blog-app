const pool = require("../config/db");

// 1. Get comments for a post
const getComments = async (req, res) => {
    try {
        const { postId } = req.params;

        const result = await pool.query(
            `SELECT * FROM comments
             WHERE post_id = $1
             ORDER BY created_at ASC`,
            [postId]
        );

        res.json(result.rows);
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch comments",
            error: error.message
        });
    }
};

// 2. Add a comment
const createComment = async (req, res) => {
    try {
        const { postId } = req.params;
        const { author_name, content } = req.body;

        if (!author_name || !content) {
            return res.status(400).json({
                message: "Author name and comment are required"
            });
        }

        const result = await pool.query(
            `INSERT INTO comments (post_id, author_name, content)
             VALUES ($1, $2, $3)
             RETURNING *`,
            [postId, author_name.trim(), content.trim()]
        );

        res.status(201).json({
            message: "Comment added successfully",
            comment: result.rows[0]
        });
    } catch (error) {
        if (error.code === "23503") {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        res.status(500).json({
            message: "Failed to add comment",
            error: error.message
        });
    }
};

// 3. Delete a comment
const deleteComment = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            "DELETE FROM comments WHERE id = $1 RETURNING *",
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Comment not found"
            });
        }

        res.json({
            message: "Comment deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to delete comment",
            error: error.message
        });
    }
};

module.exports = {
    getComments,
    createComment,
    deleteComment
};