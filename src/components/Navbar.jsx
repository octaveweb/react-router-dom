import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
    return (
        <div className='flex justify-between py-1 px-3'>
            <span className='text-3xl'>Navbar</span>

            <div className='flex gap-5 text-2xl'>
                <Link to='/'>Home</Link>
                <Link to='/about'>About</Link>
                <Link to='/contact'>Contact</Link>
                <Link to='/product'>Product</Link>
            </div>

        </div>
    )
}

export default Navbar
