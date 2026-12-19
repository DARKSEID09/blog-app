const pool = require("../config/db");

// 1. Get all posts
const getPosts = async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT
                p.id,
                p.title,
                p.content,
                p.created_at,
                COUNT(c.id)::INTEGER AS comment_count
            FROM posts p
            LEFT JOIN comments c ON p.id = c.post_id
            GROUP BY p.id
            ORDER BY p.created_at DESC
        `);

        res.json(result.rows);
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch posts",
            error: error.message
        });
    }
};

// 2. Get a single post
const getPostById = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            "SELECT * FROM posts WHERE id = $1",
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        res.json(result.rows[0]);
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch post",
            error: error.message
        });
    }
};

// 3. Create a post
const createPost = async (req, res) => {
    try {
        const { title, content } = req.body;

        if (!title || !content) {
            return res.status(400).json({
                message: "Title and content are required"
            });
        }

        const result = await pool.query(
            `INSERT INTO posts (title, content)
             VALUES ($1, $2)
             RETURNING *`,
            [title.trim(), content.trim()]
        );

        res.status(201).json({
            message: "Post created successfully",
            post: result.rows[0]
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to create post",
            error: error.message
        });
    }
};

// 4. Update a post
const updatePost = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, content } = req.body;

        if (!title || !content) {
            return res.status(400).json({
                message: "Title and content are required"
            });
        }

        const result = await pool.query(
            `UPDATE posts
             SET title = $1, content = $2
             WHERE id = $3
             RETURNING *`,
            [title.trim(), content.trim(), id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        res.json({
            message: "Post updated successfully",
            post: result.rows[0]
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to update post",
            error: error.message
        });
    }
};

// 5. Delete a post
const deletePost = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            "DELETE FROM posts WHERE id = $1 RETURNING *",
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        res.json({
            message: "Post and its comments deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to delete post",
            error: error.message
        });
    }
};

module.exports = {
    getPosts,
    getPostById,
    createPost,
    updatePost,
    deletePost
};