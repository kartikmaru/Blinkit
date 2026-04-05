import React, { useEffect, useState } from 'react'
import Header from './components/Header'
import Categories from './components/Categories'
import ProductCard from './components/ProductCard'
import Footer from './components/Footer'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function App() {

  const [product, setProduct] = useState([])
  const API = import.meta.env.VITE_PRODUCT_API


  async function printProduct() {

    const response = await fetch(API)
    const data = await response.json()
    setProduct(data)
  }

  useEffect(
    () => {
      printProduct()
    },
    []
  )

  const chocolate = product.filter((item) => {
    return (item.category === "Chocolate Packs")
  })
  const ChocolateBars = product.filter((item) => {
    return (item.category === "Chocolate Bars")
  })
  const ShapedChocolates = product.filter((item) => {
    return (item.category === "Shaped Chocolates")
  })




  return (
    <div className='w-full mx-auto '>
      <Header />
      <div className='max-w-7xl mx-auto'>
        <img className='cursor-pointer hidden lg:block' src="https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=2700/layout-engine/2026-01/Frame-1437256605-2-2.jpg" alt="" />
        <div className=' hidden lg:grid grid-cols-4 gap-3 pl-4 my-9'>
          <img className='cursor-pointer' src="https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=720/layout-engine/2023-07/pharmacy-WEB.jpg" alt="" />
          <img className='cursor-pointer' src="https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=720/layout-engine/2026-01/pet_crystal_WEB-1.png" alt="" />
          <img className='cursor-pointer' src="https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=720/layout-engine/2026-01/baby_crystal_WEB-1.png" alt="" />
        </div>
        <p className='font-bold block lg:hidden ml-4 mt-5'>Shop By Category</p>
        <Categories />
        <ProductCard chocolate={chocolate} category={"Chocolate Packs"} />
        <ProductCard chocolate={ChocolateBars} category={"Chocolate Bars"} />
        <ProductCard chocolate={ShapedChocolates} category={"Shaped Chocolates"} />
        <Footer />
      </div>
    </div>
  )
}
