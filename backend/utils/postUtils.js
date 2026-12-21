function validatePost(title, content) {
    if (!title || !content) {
        return false;
    }

    return true;
}

module.exports = validatePost;