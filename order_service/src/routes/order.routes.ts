import express from "express";
import { MessageBroker } from "../utils/broker";
import { OrderEvent } from "../types";


const router = express.Router();

router.post('/order', async(req:express.Request, res:express.Response)=>{
    //order create logic

    // 3rd step: publish the message

    await MessageBroker.publish({
          topic:"OrderEvents",
          headers:{
            token: req.headers.authorization
          },
          event: OrderEvent.CREATE_ORDER,
          message:{
            orderId:1,
            items:[{
                    productId:1,
                    quantity:1,
                 },
                 {
                    productId:2,
                    quantity: 2,


                 }
                
                ]
          }

    })

    return res.status(201).json({message: "Create order"})
})


router.get('/order', async(req:express.Request, res:express.Response)=>{
    return res.status(201).json({message: "get order"})
})

router.get('/order/:id', async(req:express.Request, res:express.Response)=>{
    return res.status(201).json({message: "Update order"})
})

router.delete('/order/:id', async(req:express.Request, res:express.Response)=>{
    return res.status(201).json({message: "Delete order"})
})


export default router;