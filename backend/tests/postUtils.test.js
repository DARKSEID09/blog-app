const validatePost = require("../utils/postUtils");

test("valid post should return true", () => {
    expect(validatePost("My First Post", "Hello World")).toBe(true);
});

test("empty title should return false", () => {
    expect(validatePost("", "Hello World")).toBe(false);
});

test("empty content should return false", () => {
    expect(validatePost("My First Post", "")).toBe(false);
});

test("empty title and content should return false", () => {
    expect(validatePost("", "")).toBe(false);
});