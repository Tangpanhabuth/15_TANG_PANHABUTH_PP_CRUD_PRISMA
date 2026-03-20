import React from 'react'

export default async function FetchServer() {

    const URL = "https://fakestoreapi.com/products"
    const data = await fetch(URL)
    const product = await data.json()


  return (
   <div>
      <h1>Products</h1>
      {product.map((item) => (
        <div key={item.id} className='p-5'>
          <p className='text-cyan-300' >{item.title}</p>
          <p>${item.price}</p>
        </div>
      ))}
    </div>
  )
}
