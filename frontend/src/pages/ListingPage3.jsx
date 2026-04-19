import React, { useContext } from 'react'
import { FaArrowLeftLong } from 'react-icons/fa6'
import { useNavigate } from 'react-router-dom'
import { listingDataContext } from '../Context/ListingContext'

const ListingPage3 = () => {
    const navigate = useNavigate()
    const {title, setTitle,
         description, setDescription,
         frontendImage1, setFrontendImage1,
         frontendImage2, setFrontendImage2,
         frontendImage3, setFrontendImage3,
         backendImage1, setBackendImage1,
         backendImage2, setBackendImage2,
         backendImage3, setBackendImage3,
         rent, setRent,
         category, setCategory,
         landMark, setLandMark,
         city, setCity,handleAddListing,
        adding, setAdding} = useContext(listingDataContext)

  return (
    <div className='w-full h-screen bg-white flex items-center justify-center gap-2.5 flex-col overflow-auto relative'>
   <div className="w-12 h-12 cursor-pointer bg-[red] absolute top-[5%] left-5 rounded-full flex items-center justify-center"><FaArrowLeftLong size={25} color="white" 
    onClick={()=>navigate("/listingpage2")}/></div>

    <div className='w-[95%] flex items-start justify-start text-[25px] md:w-[80%] md:mt-16 mt-0'>
    <h1 className='text-[20px] text-[#2727227] md:text-[30px] text-ellipsis text-nowrap overflow-hidden'>
    {`In ${landMark.toUpperCase()},  ${city.toUpperCase()}`}
    </h1>
    </div>

    <div className='w-[95%] h-90 flex items-center justify-center flex-col md:w-[80%] md:flex-row'>
      <div className='w-full h-[65%] md:w-[70%] md:h-full overflow-hidden flex items-center justify-center border-2 border-white'>
        <img src={frontendImage1} alt="" className='w-full'/>
      </div>
      <div className='w-full h-[50%] flex items-center justify-center md:w-[50%] md:h-full md:flex-col bg-black'>
      <div className='w-full h-full overflow-hidden flex items-center justify-center border-2 bg-white'>
         <img src={frontendImage2} alt="" className='w-full'/>
      </div>
      <div className='w-full h-full overflow-hidden flex items-center justify-center border-2 bg-white'>
         <img src={frontendImage3} alt="" className='w-full'/>
      </div>
      </div>
    </div>

     <div className='w-[95%] flex items-start justify-start text-[18px] md:w-[80%] md:text-[25px]'>
       {`${title.toUpperCase()} ${category.toUpperCase()}, ${landMark.toUpperCase()}`}
      </div>

       <div className='w-[95%] flex items-start justify-start text-[18px] md:w-[80%] md:text-[25px] text-gray-800'>
       {`${description.slice(0,180)+ "...".toUpperCase()}`}
      </div>

       <div className='w-[95%] flex items-start justify-start text-[18px] md:w-[80%] md:text-[25px]'>
       {`Rs.${rent}/day`}
      </div>

      <button className='px-12 py-2 bg-[#f01f1f] text-white text-[18px] md:px-25 rounded-lg cursor-pointer md:absolute  md:right-120 -bottom-2'
      onClick={handleAddListing} disabled={adding}>
        {adding? "adding..." : "Add Listing"}
      </button>
      <br />
    </div>
  )
}

export default ListingPage3
