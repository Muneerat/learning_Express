import express from 'express'
import { createPost, deletePost, getPostForUser, getPosts, getSinglePost, likePost, unlikePost, updatePost } from '../controllers'
const postRoute = express().router

postRoute.get('/', getPosts);
postRoute.post('/', createPost)
postRoute.get('/:id', getSinglePost)
postRoute.put('/:id', updatePost)
postRoute.delete('/:id', deletePost)
postRoute.get('/user/:userId', getPostForUser)
postRoute.post('/:id/like', likePost)
postRoute.post('/:id/unlike', unlikePost)

export default postRoute