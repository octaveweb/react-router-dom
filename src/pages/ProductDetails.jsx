import React from 'react'
import { useParams } from 'react-router-dom'

const ProductDetails = () => {
    const parems = useParams()
    return (
        <div className='text-7xl'>
            <h1 className='py-2 px-1.5 font-bold capitalize'>{parems.id} Details page</h1>
        </div>
    )
}

export default ProductDetails
