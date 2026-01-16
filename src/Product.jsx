import React from 'react'
import p1 from "./assets/product1.jpg"
import p2 from "./assets/product2.jpg"
import p3 from "./assets/product3.jpg"

function Product() {
  return (
    <div className='product'>
        <div className='p-'>
            <img src={p1} alt="" />
            <p>This oil will be good for Health</p>
        </div>
        <div className="p-">
            <img src={p2} alt="" />
            <p>This fragrence smell is Atractive</p>
        </div>
        <div className='p-'>
            <img src={p3} alt="" />
            <p>This Gun only For playing purpose , <br />suitable for kids so Think before Use</p>
        </div>
    </div>
  )
}

export default Product