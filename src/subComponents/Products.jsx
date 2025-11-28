import React from "react";

const Products = ({ state, dispatch }) => {
  const { cart, product } = state;
  return (
    <div
      style={{ width: "80%",  display: "flex", flexWrap: "wrap", margin: "5px" }}
    >
      {product.map((pro) => {
        return (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              margin: "15px",
              padding: "5px",
              border: "2px solid gray",
            }}
          >
            <img
              src={pro.thumbnail}
              alt={pro.title}
              style={{ width: "200px" , height:'200px'}}
            />
            <div style={{ display: "flex", justifyContent: "space-around" }}>
              <span style={{maxWidth:'100px'}}>{pro.title}</span>
              <span>${pro.price}</span>
            </div>

            {
            cart.filter((item) => item.id === pro.id).length === 1 ? (
              <button
                style={{
                  backgroundColor: "red",
                  margin: "2px",
                  padding: "8px",
                }}
                onClick={() =>
                  dispatch({
                    type: "REMOVE_FROM_CART",
                    payload: pro,
                  })
                }
              >
                Remove from Cart
              </button>
            ) : (
              <button
                style={{
                  backgroundColor: "green",
                  margin: "2px",
                  padding: "8px",
                }}
                onClick={() =>
                  dispatch({
                    type: "ADD_TO_CART",
                    payload: {
                      id: pro.id,
                      title: pro.title,
                      img: pro.thumbnail,
                      qnt: 1,
                      price: pro.price,
                    },
                  })
                }
              >
                Add To Cart
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default Products;
