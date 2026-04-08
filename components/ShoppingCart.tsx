import React from 'react';

const ShoppingCart = () => {
    // Sample state for cart items
    const [cartItems, setCartItems] = React.useState([]);

    // Function to add item to cart
    const addToCart = (item) => {
        setCartItems([...cartItems, item]);
    };

    // Function to remove item from cart
    const removeFromCart = (item) => {
        setCartItems(cartItems.filter(cartItem => cartItem.id !== item.id));
    };

    // Calculate total price
    const totalPrice = cartItems.reduce((total, item) => total + item.price, 0);

    return (
        <div>
            <h2>Shopping Cart</h2>
            <ul>
                {cartItems.map(item => (
                    <li key={item.id}>
                        {item.name} - ${item.price.toFixed(2)}
                        <button onClick={() => removeFromCart(item)}>Remove</button>
                    </li>
                ))}
            </ul>
            <h3>Total: ${totalPrice.toFixed(2)}</h3>
            <button onClick={() => console.log('Checkout')}>Checkout</button>
        </div>
    );
};

export default ShoppingCart;