import React, { useContext } from 'react'
import { CartContext } from '../context/CartContext'
import ProductCard from './ProductCard'
import toast from 'react-hot-toast'

const Cart = () => {
    const { cart, dispatch } = useContext(CartContext)

    const totalPrice = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

    if (cart.length == 0) {
        return <div>Your cart is empty!</div>
    }


    return (
        <>
            <h1 className='text-2xl sm:text-4xl'>Shopping Cart🛒</h1>
            <div className='max-w-8xl mx-auto px-4 py-8'>
                <div className='sm:py-5  grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-6'>
                {
                    cart.map((product) => (
                        <div key={product.id}>
                            <img src={product.image} alt="" />
                            <h2>Name: {product.name}</h2>
                            <p>Price: {product.price} $</p>
                            <p>Quantity: {product.quantity}</p>

                            <button
                                onClick={() =>{
                                    
                                    dispatch({ type: "REMOVE_FROM_CART", payload: product.id })
                                    toast.error('Product is removed successfully')
                                }
                                }
                                className='bg-red-600 px-4 py-2 rounded-lg text-white'
                            >
                                Remove
                            </button>
                        </div>
                    ))
                }
            </div>
            </div>
            <h3>Total: ${totalPrice}</h3>

            <button onClick={() => {
                dispatch({ type: "CLEAR_CART" })
                toast.success('Cart is cleared!')
        }} className='bg-gray-600 rounded p-2 text-white'>
                Clear Cart
            </button>
        </>

    )
}

export default Cart
