import React from 'react'
import { Link } from 'react-router-dom'

const RenderData = (props) => {
    return (
        <div className='text-7xl'>
            <h1 className='py-2 px-1.5 font-bold'>{props.name}</h1>
            <div className='flex gap-5 text-2xl'>
                {props.data.map((elm) => {
                    return <Link to={elm}>{elm}</Link>
                })}
            </div>
        </div>
    )
}

export default RenderData
