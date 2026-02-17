module.exports = {
    paths:{
        "/api/posts/all":{
            get: {
                summary: "Get all posts",
                tags: ["Posts"],
                responses:{
                    200: {description: "List of posts"}
                }
            },
        },
        "/api/posts/create":{
            post: {
                summary: "Create a new post",
                tags: ["Posts"],
                requestBody: {
                    required: true,
                    content: {
                        "application/json":{
                            schema: {$ref: "#/components/schemas/Post"}
                        }
                    }
                },
                responses:{
                    201: {description: "Post successfully created !"},
                    400: {description: "Validation error"}
                }
            }
        },
        "/api/posts/{id}":{
            get: {
                summary: "Get post by Id",
                tags: ["Posts"],
                parameters: [
                {$ref: "#/components/parameters/PostId"}
                ],
                responses: {
                    200: { description: "Post found" },
                    400: { description: "Invalid ObjectId" },
                    404: { description: "Post not found" },
                },
            },
            put: {
                summary: "Update post by ID",
                tags: ["Posts"],
                parameters: [
                     {$ref: "#/components/parameters/PostId"}
                ],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {$ref: "#/components/schemas/Post"}
                        }
                    }
                },
                responses: {
                    200: { description: "Post successfully updated" },
                    400: { description: "Invalid ObjectId" },
                    404: { description: "Post not found" },
                }
            },
            delete: {
                summary: "Delete post by Id",
                tags: ["Posts"],
                parameters: [
                    {$ref: "#/components/parameters/PostId"}
                ],
                responses:{
                    200: { description: "Post successfully deleted" },
                    400: { description: "Invalid ObjectId" },
                    404: { description: "Post not found" },
                }
            }
        }
    }
}