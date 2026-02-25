export const Createorder = async(input:any) => {
    return {message: "created order from service"}
}


export const Getorder = async() => {
    return {message: "get order from service"}
}

export const Editorder = async(id:number, input:any) => {
    return {message: "update order from service"}
}

export const Deleteorder = async(id:number) => {
    return {message: "delete order from service"}
}