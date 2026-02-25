import { CartLineItem } from "../db/schema";
import { CartEditRequestInput, CartRequestInput } from "../dto/cartRequest.dto";
import { CartRepositoryType } from "../repository/cart.repository";
import { GetProductDetails, GetStockDetails } from "../utils/broker/api";
import { AuthorizeError, NotFoundError } from "../utils/error";
import { logger } from "../utils/logger";

export const CreateCart = async(input:CartRequestInput & { customerId:number },repo:CartRepositoryType) => {

    // make a call to our catalog microservice  
    // synchronize call

    const product = await GetProductDetails(input.productId);
    
    if(product.stock < input.qty){
      throw new NotFoundError("Product is out of stock");
    }

    // find if the product is already in cart

    const lineItem = await repo.findCartByProductId(input.customerId, input.productId);


    if(lineItem){
      return repo.updateCart(lineItem.id, lineItem.qty + input.qty)
    }


    return await repo.createCart((input as any).customerId,{
      productId: product.id,
      price: product.price.toString(),
      qty: input.qty,
      itemName: product.name,
      variant: product.variant
    } as CartLineItem)
}

export const GetCart = async(id:number,repo:CartRepositoryType) => {
    
      // get customer cart data

      const cart = await repo.findCart(id)

      if(!cart){
            throw new NotFoundError("Cart Not Found")
      }



      // list out all line items in the cart

      const lineItems = cart.lineItems;


      if(!lineItems.length){
            throw new NotFoundError("cart is empty")
      }

      // verify with inventory service if the product is in still available

      const stockDetails = await GetStockDetails(
            lineItems.map((item) => item.productId)
      )

      if(Array.isArray(stockDetails)){

            //update the stock availability in cart line items
            lineItems.forEach((item) => {
                  const stockItem = stockDetails.find((stock) => stock.id === item.productId);
                  if(stockItem){
                        item.availability = stockItem.stock;
                  }
            })

      }


      //update cart line items with latest stock availability

      cart.lineItems = lineItems;
      

      // return update cart data with latest stock

      return cart;
}


const AuthorizedCart = async(lineItemId:number, customerId:number, repo:CartRepositoryType)=>{
      const cart = await repo.findCart(customerId);

      if(!cart){
            throw new NotFoundError("Cart Does Not Exist");
      }

      const lineItem = cart.lineItems.find((item) => item.id === lineItemId);

      if(!lineItem){
            throw new AuthorizeError("Unauthorized Access to Edit this Cart");
      }

      return lineItem;
}

export const EditCart = async(
       input:CartEditRequestInput & { customerId:number },
       repo:CartRepositoryType) => {

       await AuthorizedCart(input.id, input.customerId, repo);
      const data = await repo.updateCart(input.id, input.qty)
      return data;
}

export const DeleteCart = async(input:{id:number,customerId:number},repo:CartRepositoryType) => {
      const data = await repo.deleteCart(input.id)
      return data;  
}