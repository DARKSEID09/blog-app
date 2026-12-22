const request = require("supertest");
const app = require("../server");
const pool = require("../config/db");

describe("Blog API Integration Tests", () => {

    let testPostId;

    // TEST 1: Home route
    test("GET / should return welcome message", async () => {

        const response = await request(app).get("/");

        expect(response.statusCode).toBe(200);
        expect(response.body.message).toBe("Welcome to Blog App API!");
        expect(response.body.status).toBe("Server is running");

    });

    // TEST 2: Get all posts
    test("GET /api/posts should return posts", async () => {

        const response = await request(app).get("/api/posts");

        expect(response.statusCode).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);

    });

    // TEST 3: Create a post
    test("POST /api/posts should create a new post", async () => {

        const response = await request(app)
            .post("/api/posts")
            .send({
                title: "Jest Integration Test",
                content: "Testing POST API using Supertest"
            });

        expect(response.statusCode).toBe(201);
        expect(response.body.message).toBe("Post created successfully");
        expect(response.body.post.title).toBe("Jest Integration Test");

        testPostId = response.body.post.id;

    });

    // TEST 4: Reject post with missing content
    test("POST /api/posts should reject empty content", async () => {

        const response = await request(app)
            .post("/api/posts")
            .send({
                title: "Invalid Test Post",
                content: ""
            });

        expect(response.statusCode).toBe(400);
        expect(response.body.message).toBe("Title and content are required");

    });

    // TEST 5: Update a post
    test("PUT /api/posts/:id should update a post", async () => {

        const response = await request(app)
            .put(`/api/posts/${testPostId}`)
            .send({
                title: "Updated Integration Test",
                content: "Testing PUT API using Supertest"
            });

        expect(response.statusCode).toBe(200);
        expect(response.body.message).toBe("Post updated successfully");
        expect(response.body.post.title).toBe("Updated Integration Test");

    });

    // TEST 6: Delete a post
    test("DELETE /api/posts/:id should delete a post", async () => {

        const response = await request(app)
            .delete(`/api/posts/${testPostId}`);

        expect(response.statusCode).toBe(200);
        expect(response.body.message)
            .toBe("Post and its comments deleted successfully");

    });

    // TEST 7: Confirm deleted post returns 404
    test("GET deleted post should return 404", async () => {

        const response = await request(app)
            .get(`/api/posts/${testPostId}`);

        expect(response.statusCode).toBe(404);
        expect(response.body.message).toBe("Post not found");

    });

    // Close PostgreSQL connection
    afterAll(async () => {
        await pool.end();
    });

});