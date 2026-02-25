import { useContext } from 'react'
import { CartContext } from '../context/CartContext'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'

const ProductCard = ({ product }) => {
    const { dispatch } = useContext(CartContext)

    const handleAdd = () => {
        dispatch({
            type: "ADD_TO_CART",
            payload: product
        })
        toast.success('Product added to cart!')
    }

    return (
        <div key={product.id} className='border border-gray-500 px-2 py-4 rounded'>
            <Link to={`/product/${product.id}`}>
                <img src={product.image} alt="" />
                <h2>{product.name}</h2>
                <p>{product.category}</p>
                <p>{product.price} $</p>
            </Link>
            <button className='bg-blue-700 p-2 text-white rounded-lg' onClick={handleAdd}>Add to cart</button>
        </div>
    )
}

export default ProductCard
