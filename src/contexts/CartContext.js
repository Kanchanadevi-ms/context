import { createContext, useContext, useState } from "react";

//create  box for cart 
const CartContext =createContext();

//provider function to store and share to other componenets

export function CartProvider ({children}){
//Global state

const[cart,setCart] = useState([]);

// functin to add products in cart
function addCart(product){
    setCart((prevCart) =>{
        const alreadyIncart = prevCart.some((item) => item.id === product.id);

        if(alreadyIncart) return prevCart;
        return[...prevCart,product];
    }

)
}
    // Remove function
    function removeFromCart(id){
        setCart((prevCart) => prevCart.filter((item) => item.id !==id));
    }
    return(
        <CartContext.Provider value={{cart,addCart,removeFromCart}}>
            {children}

        </CartContext.Provider>
    );

}
export function useCart(){
    return useContext(CartContext);
}