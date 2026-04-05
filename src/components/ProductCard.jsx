import { MdOutlineTimer } from "react-icons/md";
import Slider from "react-slick";


export default function ProductCard({chocolate,category}) {

    const settings = {
            dots: false,
            infinite: true,
            speed: 500,
            slidesToShow: 5,
            slidesToScroll: 5,
    
            responsive: [
                {
                    breakpoint: 1024,
                    settings: {
                        slidesToShow: 3,
                        slidesToScroll: 3
                    }
                },
                {
                    breakpoint: 768,
                    settings: {
                        slidesToShow: 2,
                        slidesToScroll: 2
                    }
                },
                {
                    breakpoint: 480,
                    settings: {
                        slidesToShow: 1,
                        slidesToScroll: 1
                    }
                }
            ]
        };
   
    return (
        <div className="slider-container mt-7">
            <h3 className="text-2xl font-semibold mx-4 my-8">{category}</h3>
            <Slider {...settings}>
                {chocolate.map((data, index) => (
                    <div key={index} className='px-3'>
                        <div className='bg-white mb-15 rounded-lg shadow-xl border border-gray-100'>
                            <img src={data.images[0]} alt="" />
                            <p className='flex text-xs items-center ml-4 px-2 gap-1 bg-[#eee3aecc] text-[#3c1414] w-22 rounded-2xl'><MdOutlineTimer /> 18 MINS</p>
                            <h5 className='mx-4 font-semibold my-1 overflow-hidden text-ellipsis truncate'>{data.name}</h5>
                            <p className='mx-4 text-gray-400 text-sm'>{data.quantity}</p>
                            <div className='mx-4 flex my-6 justify-between items-center'>
                                <p className='text-sm font-semibold'>${data.price}</p>
                                <button className='border border-green-500 rounded-lg bg-green-100 px-5 py-1 text-green-900 text-sm font-semibold cursor-pointer' >ADD</button>
                            </div>
                        </div>
                    </div>
                ))
                }
            </Slider>
        </div>
    )
}
