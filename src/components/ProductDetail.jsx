import React, { useContext, useState } from 'react'
import { useParams } from 'react-router-dom'
import Products from '../Products'
import { CartContext } from '../context/CartContext'
import toast from 'react-hot-toast'

const ProductDetail = () => {
  const [products, setProducts] = useState(Products)
  const { id } = useParams()
  const { dispatch } = useContext(CartContext)

  const handleAdd = () => {
    dispatch({
      type: 'ADD_TO_CART',
      payload: product
    })
    toast.success('Product added to cart!')
  }

  const product = products.find((item) => (item.id == Number(id)))
  return (
    <div className='flex '>
      <img src={product.image} alt={product.name}/>
      <div className='ml-6'>
        <h1 className='text-4xl'>{product.name}</h1>
        <p className='text-2xl my-4'>{product.description}</p>
        <p className='text-4xl'>{product.price}$</p>
        <div className='flex gap-2 my-4 justify-center'>
          <button className='bg-blue-600 text-white py-2 px-4 rounded text-2xl' onClick={handleAdd}>Add to Cart</button>
          <button className='bg-green-600 text-white py-2 px-4 rounded text-2xl'>Buy Now</button>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail
