import { config } from "dotenv";
import { ConnectDB } from "./utils/db";
import e, {Request, Response} from "express";

const app = e();
config();
const port = process.env.PORT ?? 5000;

app.get("/health", (req: Request, res: Response)=>{
    res.status(200).json({message: "Server is health is fine!!"})
})

app.get("/", (req: Request, res: Response) => {
    res.status(200).json({message: "Server is running!!"})
})

ConnectDB.then(() => {
    console.log(`Mongodb connected successfully!`);
    app.listen(port, ()=>{
        console.log(`App listen on port ${port}`)
    })
}).catch((err: Error)=> {
    console.log(`Server failed to connect with mongodb: ${err.message}`)
})
