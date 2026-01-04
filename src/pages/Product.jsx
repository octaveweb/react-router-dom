import React from 'react'
import { Link } from 'react-router-dom'

const Product = () => {
    return (
        <div className='text-7xl'>
            <h1 className='py-2 px-1.5 font-bold'>Products page</h1>
            
            <div className='flex gap-8 text-2xl m-8  underline'>
                <Link to='man'>Man</Link>
                <Link to='women'>Women</Link>
            </div>

        </div>
    )
}

export default Product
