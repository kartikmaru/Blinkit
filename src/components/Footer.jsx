import React from 'react'
import { FaFacebookF,FaTwitter,FaInstagram,FaLinkedinIn,FaHeart } from "react-icons/fa";
import { FaThreads } from "react-icons/fa6";

export default function Footer() {
    return (
        <footer>
            <div className='hidden lg:grid grid-cols-3 mt-12 gap-10'>
                <div className=''>
                    <h5 className='font-semibold text-lg'>Usefull Links</h5>
                    <div className='text-md mt-4 text-gray-500 grid grid-cols-3'>
                        <ul>
                            <li>Blog</li>
                            <li>Privacy</li>
                            <li>Terms</li>
                            <li>FAQs</li>
                            <li>Security</li>
                            <li>Contact</li>
                        </ul>
                        <ul>
                            <li>Partner</li>
                            <li>Frenchise</li>
                            <li>Seller</li>
                            <li>Warehouse</li>
                            <li>Deliver</li>
                            <li>Resources</li>
                        </ul>
                        <ul>
                            <li>Recipes</li>
                            <li>Bistro</li>
                            <li>District</li>
                            <li>Blinkit Ambulance</li>
                        </ul>
                    </div>
                </div>
                <div className='col-span-2'>
                    <h5 className='font-semibold text-lg'>Categories <span className='ml-2 text-green-600 font-light cursor-pointer'>see all</span></h5>
                    <div className='text-md mt-4 text-gray-500 grid grid-cols-3'>
                        <ul className='space-y-1'>
                            <li>Vegetables & Fruits</li>
                            <li>Cold Drinks & Juices</li>
                            <li>Bakery & Biscuits</li>
                            <li>Dry Fruits, Masala & Oil</li>
                            <li>Paan Corner</li>
                            <li>Pharma & Wellness</li>
                            <li>Personal Care</li>
                            <li>Magazines</li>
                            <li>Electronics & Electricals</li>
                            <li>Toys & Games</li>
                            <li>Rakhi Gifts</li>
                        </ul>
                        <ul className='space-y-1'>
                            <li>Dairy & Breakfast</li>
                            <li>Instant & Frozen Food</li>
                            <li>Sweet Tooth</li>
                            <li>Sauces & Spreads</li>
                            <li>Organic & Premium</li>
                            <li>Cleaning Essentials</li>
                            <li>pet Care</li>
                            <li>Kitchen & Dining</li>
                            <li>Stationery Needs</li>
                            <li>Print Store</li>
                        </ul>
                        <ul className='space-y-1'>
                            <li>Munchies</li>
                            <li>Tea, Coffee & Milk Drinks</li>
                            <li>Atta, Rice & Dal</li>
                            <li>Chicken, Meat & Fish</li>
                            <li>Home Care</li>
                            <li>Home Furnishing & Decor</li>
                            <li>Beauty & Cosmetics</li>
                            <li>Fashion & Accessories</li>
                            <li>Books</li>
                            <li>E-Gift Cards</li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className='bg-gray-50 hidden lg:flex py-4 px-12 items-center justify-center mt-18'>
                <p className='text-sm text-gray-500'>© Blink Commerce Private Limited, 2016-2026</p>
                <p className='ml-20 text-sm mr-5 font-semibold text-gray-500'>Download App</p>
                <div className='grid grid-cols-2 gap-4'>
                    <img className='w-[92px] h-[30px]'  src="https://blinkit.com/d61019073b700ca49d22.png" alt="" />
                    <img className='w-[92px] h-[30px]' src="https://blinkit.com/8ed033800ea38f24c4f0.png" alt="" />
                </div>
                <div className='flex gap-5 ml-10'>
                    <div className='size-10 bg-black rounded-full text-white flex
                    justify-center items-center text-2xl'>
                        <FaFacebookF />
                    </div>
                    <div className='size-10 bg-black rounded-full text-white flex
                    justify-center items-center text-2xl'>
                        <FaTwitter />
                    </div>
                    <div className='size-10 bg-black rounded-full text-white flex
                    justify-center items-center text-2xl'>
                        <FaInstagram />
                    </div>
                    <div className='size-10 bg-black rounded-full text-white flex
                    justify-center items-center text-2xl'>
                        <FaLinkedinIn />
                    </div>
                    <div className='size-10 bg-black rounded-full text-white flex
                    justify-center items-center text-2xl'>
                        <FaThreads /></div>  
                </div>
            </div>
            <p className='hidden lg:block text-gray-500 my-3 text-justify'>“Blinkit” is owned & managed by "Blink Commerce Private Limited" and is not related, linked or interconnected in whatsoever manner or nature, to “GROFFR.COM” which is a real estate services business operated by “Redstone Consultancy Services Private Limited”.</p>
            <h1 className=' text-5xl sm:text-7xl lg:hidden text-gray-300 font-bold  mt-20 mb-10 flex justify-center items-end'>India's Last <br /> Minute App <span className='text-red-700 ml-5'><FaHeart /></span></h1>
        </footer>
    )
}
