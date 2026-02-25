import express, { NextFunction,Request,Response } from "express";
import cors from "cors";
import orderRoutes from './routes/order.routes.js';
import cartRoutes from './routes/cart.routes.js';
import { HandleErrorWithLogger } from "./utils/error/handler.js";
import { httpLogger } from "./utils/logger/index.js";
import { MessageBroker } from "./utils/broker/index.js";
import { Consumer, Producer } from "kafkajs";



export const ExpressApp = async()=>{

     

const app = express();

app.use(express.json());
app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(httpLogger)


// 1st step connect to producer and consumer
const producer = await MessageBroker.connectProducer<Producer>();
producer.on("producer.connect", ()=>{
    console.log("producer connected");
})

const consumer = await MessageBroker.connectConsumer<Consumer>();
consumer.on("consumer.connect",()=>{
    console.log("consumer connected");
})


// 2nd step: subscribe to the topic or publish the message

await MessageBroker.subscribe((message)=>{
   console.log("Consumer received the message");
   console.log("Message Received:",message)

},"OrderEvents")


app.use(orderRoutes);
app.use(cartRoutes);
app.use('/', (req:Request,res:Response,_:NextFunction)=>{
    return res.status(200).json({message: "Order Service is up and running"})
})

app.use(HandleErrorWithLogger)

return app;

}



