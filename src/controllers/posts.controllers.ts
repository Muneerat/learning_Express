import { Request, Response } from "express";


interface Posts {
    id : number;
    userId: number;
    title: string;
    content: string;
    picture: string;
    createdAt: string;
    updatedAt: string;
    likes: number;
}


const posts: Posts[] = [

 {
    "id" : 1,
    "userId" : 2,
    "title": "How to become a backend developer",
    "content": "test",
    "picture": "",
    "createdAt": new Date().toISOString(),
    "updatedAt": new Date().toISOString(),
    "likes": 0
}
]

export const getPosts = (req: Request, res: Response) => {
    res.send(posts)
}

export const createPost = (req: Request, res: Response) => {
    const newPost : Posts = {
        ...req.body,
        id: posts.length + 1,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        picture: req.file?.filename || "",
    }
    posts.push(newPost)
    res.send(newPost)
}

export const getSinglePost = (req: Request, res: Response) => {
    const postId = parseInt(req.params.id)
    const post = posts.find(post => post.id === postId)
    res.send(post)
}

export const updatePost = (req: Request, res: Response) => {
    const postId = parseInt(req.params.id);
    const postIndex =  posts.findIndex(post => post.id === postId)
    const post = posts[postIndex];

    posts[postIndex] = {
        ...post,
        ...req.body
    }
    res.send(posts[postIndex])
} 

export const deletePost = (req: Request, res: Response) => {
    const postId = parseInt(req.params.id);
    const postIndex = posts.findIndex(post => post.id === postId)
    posts.splice(postIndex, 1)
    res.status(204).send()
}

export const getPostForUser = (req: Request, res: Response) => {
    const userId = parseInt(req.params.userId)
    const postForuser = posts.filter(post => post.userId === userId)
    res.send(postForuser)
}


export const likePost = (req: Request, res: Response) => {
    const postId = parseInt(req.params.id)
    const postIndex = posts.findIndex(post => post.id === postId)
    const post = posts[postIndex]
    post.likes = post.likes + 1
    res.send(post)
}

export const unlikePost = (req: Request, res: Response) => {
    const postId = parseInt(req.params.id)
    const postIndex = posts.findIndex(post => post.id === postId)
    const post = posts[postIndex]
    post.likes = post.likes - 1
    res.send(post)
}