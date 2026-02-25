import { useState, useRef, useEffect } from 'react'
import Products from '../Products'
import ProductCard from './ProductCard'
import { CiFilter } from 'react-icons/ci'
import { FaSortAmountDown, FaSortAmountUp } from 'react-icons/fa'

const Main = ({ searchTerm }) => {
  const [products, setProducts] = useState(Products)
  const [isOpen, setIsOpen] = useState(false)
  const [filterTerm, setFilterTerm] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const dropdownRef = useRef(null)

  const categories = ['All', ...new Set(products.map(p => p.category))]

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const filteredProducts = products
    .filter((product) => product.name.toLowerCase().includes(searchTerm.toLowerCase()))
    .sort((a, b) => filterTerm ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name))
    .filter(product => selectedCategory === 'All' || product.category === selectedCategory)
    .filter(product => {
      const minCheck = minPrice === '' || product.price >= parseFloat(minPrice)
      const maxCheck = maxPrice === '' || product.price <= parseFloat(maxPrice)
      return minCheck && maxCheck
    })

  return (
    <div className='' ref={dropdownRef}>
      <div className='w-full text-right '>
        <button onClick={() => setIsOpen(!isOpen)} className='border py-2 px-4 border-gray-400 rounded'><CiFilter /></button>
      </div>
      {isOpen && (
        <div className="absolute right-30 mt-2 w-48 bg-white border border-gray-400 rounded-lg shadow-lg">
          <ul className="py-2">
            <li>
              <h2>Sort</h2>
              <button className="px-4 py-2 hover:bg-gray-100 cursor-pointer flex gap-4 items-center w-full" onClick={() => setFilterTerm(true)}>
                <FaSortAmountDown /> A - Z
              </button>
              <button className="px-4 py-2 hover:bg-gray-100 cursor-pointer flex gap-4 items-center w-full" onClick={() => setFilterTerm(false)}>
                <FaSortAmountUp /> Z - A
              </button>
            </li>
            <li className='my-4'>
              <h2>Category</h2>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className='my-2'
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat} className='w-full'>
                    {cat}
                  </option>
                ))}
              </select>
            </li>
            <li className='px-2'>
              <h2>Price</h2>
              <input type="number" placeholder='Min Price...' className='py-2' value={minPrice} onChange={(e)=>setMinPrice(e.target.value)}/>
              <input type="number" placeholder='Max Price...' className='py-2' value={maxPrice} onChange={(e)=>setMaxPrice(e.target.value)}/>
              <button className='bg-red-600 text-white px-4 py-1 rounded' onClick={()=> {setMinPrice(''); setMaxPrice(''); setSelectedCategory('All')}}>Reset</button>
            </li>
          </ul>
        </div>
      )}
      <div className='max-w-7xl mx-auto p-4'>
        <div className='sm:py-5  grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-6 min-h-[550px]'>
        {
          filteredProducts.map((product) => (
            <ProductCard product={product} key={product.id} />
          ))
        }
        </div>
      </div>
    </div>
  )
}

export default Main
