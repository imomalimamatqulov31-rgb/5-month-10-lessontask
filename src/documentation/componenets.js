module.exports = {
  components: {
    schemas: {
      Post: {
        type: "object",
        properties: {
          post_title: {
            type: "string",
            default: "My first post",
            minLength: 3,
            maxLength: 15,
          },
          post_description: {
            type: "string",
            default: "My first description",
            minLength: 10,
          },
        },
        required: ["post_title", "post_description"],
      },
    },
    parameters: {
      PostId: {
        name: "id",
        in: "path",
        required: true,
        schema: { type: "string" },
        description: "MongoDB ObjectId",
        default: "6992f5a39b5d8699f4c7c250",
       
      },
    },
  },
};
