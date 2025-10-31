import React from "react";
import "./SingleLaptopInfo.css";
import { toast } from "react-toastify";
import { data } from "../utils/Data";
import { useParams } from "react-router-dom";

function SingleLaptopInfo({
  product,
  cartData,
  setCartData,
  addToWishlist,
  removeFromWishlist,
  wishlist = [],
}) {
  const { id, pid } = useParams();
  const c = data?.find((e) => {
    return e.categoryId === Number(id);
  });
  console.log(id, pid);
  const p = c?.products?.find((e) => {
    return e.productId === Number(pid);
  });
  const isWishlisted = wishlist.find((item) => item.productId === p.productId);
  const cartItem = cartData?.find((item) => item.productId === p.productId);

  const handleAddToWishlist = () => {
    addToWishlist(p);
    toast.success(`${p.productName} has been added to your wishlist!`);
  };

  const handleRemoveFromWishlist = () => {
    removeFromWishlist(p.productId);
    toast.error(`${p.productName} has been removed from your wishlist.`);
  };

  // const handleAddToCart = () => {
  //   setCartData((prev) => [...prev, { ...product, quantity: 1 }]);
  //   toast.success(`${product.productName} has been added to your cart!`);
  // };

  const handleAddToCart = () => {
    setCartData((prev) => [...prev, { ...p, quantity: 1 }]);

    toast.success(`${p.productName} has been added to your cart!`, {
      autoClose: 1000, // 1 second
    });
  };

  const increaseQuantity = () => {
    setCartData((prev) =>
      prev.map((item) =>
        item.productId === p.productId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQuantity = () => {
    setCartData((prev) =>
      prev.flatMap((item) => {
        if (item.productId === p.productId) {
          if (item.quantity > 1) {
            return [{ ...item, quantity: item.quantity - 1 }];
          } else {
            toast.error(`${item.productName} has been removed from your cart.`);
            return [];
          }
        }
        return [item];
      })
    );
  };
  // console.log(product.length)
  return (
    <div>
      <div className="laptop-container">
        <div className="laptop-image">
          <img src={p.productImage} alt={p.productName} />
        </div>
        <div className="laptop-details">
          <h2 className="laptop-title">{p.productName}</h2>
          <p className="laptop-description">{p.productDescription}</p>

          <div className="rating-price">
            <span className="rating">⭐ {p.productRating}</span>
          </div>

          <div className="button-group">
            {cartItem ? (
              <div className="cart-quantity-wrapper">
                <button onClick={decreaseQuantity}>-</button>
                <span>{cartItem.quantity}</span>
                <button onClick={increaseQuantity}>+</button>
              </div>
            ) : (
              <button className="btn cart add" onClick={handleAddToCart}>
                Add to Cart
              </button>
            )}

            <button
              className={
                isWishlisted ? "btn wishlist remove" : "btn wishlist add"
              }
              onClick={
                isWishlisted ? handleRemoveFromWishlist : handleAddToWishlist
              }
            >
              {isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
            </button>

            <button className="btn buy">Buy Now</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SingleLaptopInfo;
