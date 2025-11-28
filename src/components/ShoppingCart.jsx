import React, { useEffect, useReducer } from 'react'
import Products from '../subComponents/Products'
import Cart from '../subComponents/Cart'

const reducer = (state,action) => {
    switch(action.type){
        case 'ADD_PRODUCTS':
            return {...state, product : action.data}
        case 'ADD_TO_CART':
            return {...state, cart : [...state.cart,action.payload]}
        case 'REMOVE_FROM_CART':
            return {...state, cart : state.cart.filter((item)=> item.id !== action.payload.id)}
        case 'CHANGE_QNT':
            return {...state, cart : state.cart.filter(item => item.id === action.payload.id ? (item.qnt = action.payload.qnt) : item.qnt)}
        default :
             return state
    }
}
const ShoppingCart = () => {

  const [state,dispatch] = useReducer(reducer,{
    product : [],
    cart : []
  })
  useEffect(()=>{
    async function fetchProducts(){
        const response = await fetch('https://dummyjson.com/products')
        const data = await response.json()
        dispatch({
            type : 'ADD_PRODUCTS',
            data : data.products
        })
    }
    fetchProducts()
  },[])
  return (
    <div style={{display:'flex', gap:'20px'}}>
        <Products state={state} dispatch={dispatch}/>
        <Cart state={state} dispatch={dispatch}/>
    </div>
  )
}

export default ShoppingCart