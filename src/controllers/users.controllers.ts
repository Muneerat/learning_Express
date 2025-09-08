import { Request, Response } from "express";

interface Address {
    houseNumber : string;
    streetAddress : string;
    city : string;
    state : string;
}

interface User {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    avatar : string;
    createdAt : string;
    updatedAt : string;
    address : Address;
    
  
}

const users:  User[] = [
    // {
    //     "id": 3,
    //     "firstName": "Robert",
    //     "lastName": "Johnson",
    //     "email": "robert.j@example.com",
    //     "avatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    //     "createdAt": "2023-03-25",
    //     "updatedAt": "2023-08-05",
    //     address: {
    //         houseNumber: "123",
    //         streetAddress: "Main Street",
    //         city: "New York",
    //         state: "NY"
    //       }
        
    // }
];

export const getUser = (req: Request, res: Response) => {
    res.send(users);
}

// export const createUser = (req: Request, res: Response) => {
//     console.log(Request)
//     console.log(users)
//     res.send(users);
// }

export const createUser = (req: Request, res: Response) => {
    console.log(req.body)
   const newUser: User = {
     ...req.body,
     id: (users.length + 1),
     createdAt: new Date().toISOString(),
     updatedAt: new Date().toDateString(),
   }
    users.push(newUser);
    res.status(201).json(newUser);
  };

  
  export const getSingleUser = (req:Request, res:Response) => {
    const userId = parseInt(req.params.id)

    const user = users.find(user => user.id === userId)
    res.json(user)

  }
  
  export const updateUser = (req: Request, res:Response) => {
    const userId = parseInt(req.params.id)
    const userIndex = users.findIndex(user => user.id === userId)
    const user = users[userIndex]


    users[userIndex] = {
        ...user,
        ...req.body
    }
    res.json(users[userIndex])
  }

  export const deleteUser = (req: Request, res: Response) => {
    const userIndex = users.findIndex(user => user.id === parseInt(req.params.id))
    users.splice(userIndex, 1)
    res.status(204).send()
    
  }