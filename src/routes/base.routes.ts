import express from 'express';
import { sayHello } from '../controllers';


const baseRoute = express().router;
// const sayHello = (req: Request,res: Response) =>{
//     res.send("Hello from social media application")
// }
// app.get("/", sayHello)
// app.listen(port, () =>{
//     console.log(`Server is running on port ${port}`)
// })

baseRoute.get("/", sayHello);

export default baseRoute