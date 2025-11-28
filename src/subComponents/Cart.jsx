import React, { useEffect, useState } from "react";

const Cart = ({ state, dispatch }) => {
  const {cart} = state
  const [price,setTotalPrice] = useState(0)
  const [totalItems,setTotalItems] = useState(0)
  const changeQnt = (id,qnt)=>{
        dispatch({
            type : 'CHANGE_QNT',
            payload : {
                id,qnt
            }
        })
  }
  useEffect(()=>{
    setTotalPrice(cart.reduce((acc,item)=> acc + item.price * item.qnt,0))
    setTotalItems(cart.reduce((acc,item)=> acc + item.qnt,0))
  },[cart])
  return (
    <div style={{ backgroundColor: "lightgray", width: "20%" }}>
      <div style={{ display: "flex", flexDirection: "column" ,justifyContent:'center',alignItems:'center'}}>
        <h3>Cart</h3>
        <div>Total Price : $ {price}</div>
        <div>Total Items : {totalItems}</div>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          margin: "5px",
        }}
      >
        {state.cart?.map((pro) => {
          return (
            <div
                key={pro.id}
              style={{
                display: "flex",
                width: "100%",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <img src={pro.img} alt={pro.title} width="100px" />
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                }}
              >
                <span>{pro.title}</span>
                <span>${pro.price}</span>
              </div>
              <div style={{ display: "flex" }}>
                <button onClick={()=> changeQnt(pro.id,pro.qnt - 1)}>-</button>
                <span>{pro.qnt}</span>
                <button onClick={()=> changeQnt(pro.id,pro.qnt + 1)}
                >+</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Cart;
