
import express from "express";
import { getComments, createComment, updateComment, deleteComment, getSinglCommentForPost, getCommentsForPost, likeComment, unlikeComment } from "../controllers/comment.controllers";

const commentRoute = express().router

commentRoute.get('/', getComments)
commentRoute.post('/', createComment)
commentRoute.put('/:id', updateComment)
commentRoute.delete('/:id', deleteComment)
commentRoute.get('/:id', getSinglCommentForPost)
commentRoute.get('/post/:postId', getCommentsForPost)
commentRoute.post('/:id/like', likeComment)
commentRoute.post('/:id/unlike', unlikeComment)

export default commentRoute