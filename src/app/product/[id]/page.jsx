"use client"
import Link from 'next/link'
import { useParams } from 'next/navigation'
import React, { useEffect, useState } from 'react'

function page() {
    let {id}=useParams()
  let [data,setData]=useState([])
  useEffect(()=>{
    fetch(`https://dummyjson.com/products/${id}`).then(a=>a.json()).then(b=>setData(b))
  },[id])
  return (
    <div>page {id}
    <h3>{data.title} <img src={data.thumbnail} alt="" /></h3> </div>
  )
}

export default page