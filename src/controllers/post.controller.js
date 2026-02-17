
const { globalError, ClientError } = require("shokhijakhon-error-handler")
const PostModel = require("../models/Post.model")
const { isValidObjectId } = require("mongoose")

module.exports = {
    async CREATE(req, res){
        try {

            let newPost = req.body
            let insertPost = await PostModel.create(newPost)
            return res.status(201).json({message: "Post successfully created", status: 201})
        } catch (error) {
            return globalError(error, res)
            
        }
    },
      async GET(req, res){
        try {
            let {id} = req.params;
             if (!id) {
      const posts = await PostModel.find().sort({ createdAt: -1 });
      return res.status(200).json(posts);
    }
            if(id){
                if(!isValidObjectId(id)) throw new ClientError('Invalid object id', 400)
                    const findPost = await PostModel.findById(id);
                if(!findPost) throw new ClientError("Post not found", 404)
                    return res.json(findPost)
            }
            
        } catch (error) {
            return globalError(error, res)
            
        }
    },
      async UPDATE(req, res){
        try {
              let {id} = req.params;
            if(id){
                if(!isValidObjectId(id)) throw new ClientError('Invalid object id', 400)
                    const findPost = await PostModel.findById(id);
                if(!findPost) throw new ClientError("Post not found", 404)
                let updateData = req.body
            await findPost.updateOne(updateData)
            return res.status(200).json({message: "Post successfully updated", status: 200})
            }
            
            
        } catch (error) {
            return globalError(error, res)
            
        }
    },
      async DELETE(req, res){
        try {
            
             let {id} = req.params;
            if(id){
                if(!isValidObjectId(id)) throw new ClientError('Invalid object id', 400)
                    const findPost = await PostModel.findById(id);
                if(!findPost) throw new ClientError("Post not found", 404)
            
                await findPost.deleteOne()
                            return res.status(200).json({message: "Post successfully delted", status: 200})
            }
        } catch (error) {
            return globalError(error, res)
            
        }
    }
}