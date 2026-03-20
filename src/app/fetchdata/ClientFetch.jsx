"use client"
import React, { useEffect, useState } from 'react'

export default function ClientFetch() {

    const [product, setProduct] = useState()
    const URL = "https://fakestoreapi.com/products"

    useEffect(()=>{
        const fetchApi = async ()=>{
            const response = await fetch(URL)
            const data = await response.json()
            setProduct(data)
            console.log(data)
        } 
        fetchApi()
},[])


  return (
    <div>
        Fetch Clinet Side
    </div>
    
  )
}
