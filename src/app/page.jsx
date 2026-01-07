"use client"
import Link from 'next/link'
import React, { useEffect, useState } from 'react'

function page() {
  let [data,setData]=useState([])
  useEffect(()=>{
    fetch('https://dummyjson.com/products').then(a=>a.json()).then(b=>setData(b.products))
  },[])
  return (
    <div>
      <h2 className='text-center text-black font-bold text-xl py-2 bg-white'>Home page</h2>
      <div className='grid grid-cols-4'>
        {data.map((a)=>(
          <div className='border p-2' key={a.id}>
            <img className='text-center ' src={a.thumbnail} alt="" />
           <div className='text-center'> <Link href={`/product/${a.id}`}>{a.title}</Link></div>

          </div>
        ))}

      </div>
    </div>
  )
}

export default page