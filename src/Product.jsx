import React from 'react'
import './Pro.css'
const Product = ({date}) => {
  return (
    <div className='div11'>
      {/* <h1>{data.name}</h1>
      <p>Price: {data.Price}</p> */}
      <h1>{date.name}</h1>
      <p>Price: {date.Price}</p>
    </div>
  )
}

export default Product