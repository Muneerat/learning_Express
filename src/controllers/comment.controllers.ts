import { Response, Request } from "express";

interface Comment {
    id: number;
    postId: number;
    comment: string;
    createdAt: string;
    updatedAt: string;
    likes: number;
}

const comments: Comment[] =[
    {
        id: 1,
        postId: 1,
        comment: "This is a comment",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        likes: 0
    }
]

export const getComments = (req: Request, res: Response) => {
    res.send(comments)
}

export const getSinglCommentForPost = (req: Request, res: Response) => {
    const commentId = parseInt(req.params.id)
    const comment = comments.find(comment => comment.id === commentId)
    res.send(comment)
}

export const getCommentsForPost = (req: Request, res: Response) => {
    const postId = parseInt(req.params.postId)
    const commentForPost = comments.filter(comment => comment.postId === postId)
    res.send(commentForPost)
}

export const createComment = (req: Request, res: Response) => {
    const newComment = {
        ...req.body,
        id: comments.length + 1,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    }
    comments.push(newComment)
    res.send(newComment)
}

export const updateComment = (req: Request, res: Response) => {
    const commentId = parseInt(req.params.id)
    const commentIndex = comments.findIndex(comment => comment.id === commentId);
    const comment = comments[commentIndex];
    comments[commentIndex] = {
        ...comment,
        ...req.body,
    }
    res.json(comments[commentIndex])
}

export const deleteComment= (req: Request, res: Response) => {
    const commentId = parseInt(req.params.id)
    const commentIndex = comments.findIndex(comment => comment.id === commentId);
    comments.splice(commentIndex, 1)
    res.send()
}

export const likeComment = (req: Request, res: Response) => {
    const commentId = parseInt(req.params.id)
    const commentIndex = comments.findIndex(comment => comment.id === commentId);
    const comment = comments[commentIndex];
    comment.likes = comment.likes + 1
    res.send(comment)
}

export const unlikeComment = (req: Request, res: Response) => { 
    const commentId = parseInt(req.params.id)
    const commentIndex = comments.findIndex(comment => comment.id === commentId);
    const comment = comments[commentIndex];
    comment.likes = comment.likes - 1
    res.send(comment)
}