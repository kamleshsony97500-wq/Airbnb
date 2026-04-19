import React, { useContext } from 'react'
import { FaArrowLeftLong } from 'react-icons/fa6'
import { GiHamburgerMenu } from "react-icons/gi";
import { CgProfile } from "react-icons/cg";
import { MdWhatshot } from "react-icons/md";
import { GiFamilyHouse } from "react-icons/gi";
import { MdBedroomParent } from "react-icons/md";
import { MdOutlinePool } from "react-icons/md";
import { GiWoodCabin } from "react-icons/gi";
import { SiHomeassistantcommunitystore } from "react-icons/si";
import { IoBedOutline } from "react-icons/io5";
import { FaTreeCity } from "react-icons/fa6";
import { BiBuildingHouse } from "react-icons/bi";
import { useNavigate } from 'react-router-dom'
import { listingDataContext } from '../Context/ListingContext';

const ListingPage2 = () => {
    const navigate = useNavigate()
    const {category, setCategory} = useContext(listingDataContext)

  return (
     <div className='w-full h-screen bg-white flex items-center justify-center relative overflow-auto'>
      <div className="w-12 h-12 cursor-pointer bg-[red] absolute top-[5%] left-5 rounded-full flex items-center justify-center"><FaArrowLeftLong size={25} color="white" 
      onClick={()=>navigate("/listingpage1")}/></div>

      <div className='w-55 h-12 text-[20px] bg-[#f14242] text-white flex items-center justify-center rounded-[30px]  absolute top-[5%] right-2.5 shadow-lg cursor-pointer'>
       SetUp Your Category
    </div>

    <div className='w-full md:w-225 max-w-225 h-125 flex items-center justify-start flex-col  gap-10 mt-5 overflow-auto'>
    <h1 className='text-[18px] text-black md:text-[30px] px-4'>
     Which of these best describes your place?
    </h1>

    <div className='w-full md:w-[70%] max-w-225 h-full flex items-center justify-center flex-wrap  gap-5'>
    <div className={`w-45 h-25 flex items-center justify-center flex-col cursor-pointer border-2 hover:border-[#a6a5a5] text-[16px] rounded-lg border-[#ccc] ${category == "villa" ? "border-4 border-[#8b8b8b]" : ""}`}
    onClick={()=>setCategory("villa")}>
    <GiFamilyHouse className="w-8 h-8 text-black"/>
    <h3>Villa</h3>
    </div>

     <div className={`w-45 h-25 flex items-center justify-center flex-col cursor-pointer border-2 hover:border-[#a6a5a5] text-[16px] rounded-lg border-[#ccc] ${category == "farmHouse" ? "border-4 border-[#8b8b8b]" : ""}`}
     onClick={()=>setCategory("farmHouse")}>
    <FaTreeCity className="w-8 h-8 text-black"/>
    <h3>Farm House</h3>
    </div>

     <div className={`w-45 h-25 flex items-center justify-center flex-col cursor-pointer border-2 hover:border-[#a6a5a5] text-[16px] rounded-lg border-[#ccc] ${category == "poolHouse" ? "border-4 border-[#8b8b8b]" : ""}`}
     onClick={()=>setCategory("poolHouse")}>
    <MdOutlinePool className="w-8 h-8 text-black"/>
    <h3>Pool House</h3>
    </div>

     <div className={`w-45 h-25 flex items-center justify-center flex-col cursor-pointer border-2 hover:border-[#a6a5a5] text-[16px] rounded-lg border-[#ccc] ${category == "rooms" ? "border-4 border-[#8b8b8b]" : ""}`}
     onClick={()=>setCategory("rooms")}>
    <MdBedroomParent className="w-8 h-8 text-black"/>
    <h3>Rooms</h3>
    </div>

     <div className={`w-45 h-25 flex items-center justify-center flex-col cursor-pointer border-2 hover:border-[#a6a5a5] text-[16px] rounded-lg border-[#ccc] ${category == "flat" ? "border-4 border-[#8b8b8b]" : ""}`}
     onClick={()=>setCategory("flat")}>
    <BiBuildingHouse className="w-8 h-8 text-black"/>
    <h3>Flat</h3>
    </div>

     <div className={`w-45 h-25 flex items-center justify-center flex-col cursor-pointer border-2 hover:border-[#a6a5a5] text-[16px] rounded-lg border-[#ccc] ${category == "pg" ? "border-4 border-[#8b8b8b]" : ""}`}
     onClick={()=>setCategory("pg")}>
    <IoBedOutline className="w-8 h-8 text-black"/>
    <h3>PG</h3>
    </div>

     <div className={`w-45 h-25 flex items-center justify-center flex-col cursor-pointer border-2 hover:border-[#a6a5a5] text-[16px] rounded-lg border-[#ccc] ${category == "cabin" ? "border-4 border-[#8b8b8b]" : ""}`}
     onClick={()=>setCategory("cabin")}>
    <GiWoodCabin className="w-8 h-8 text-black"/>
    <h3>Cabin</h3>
    </div>

     <div className={`w-45 h-25 flex items-center justify-center flex-col cursor-pointer border-2 hover:border-[#a6a5a5] text-[16px] rounded-lg border-[#ccc] ${category == "shop" ? "border-4 border-[#8b8b8b]" : ""}`}
     onClick={()=>setCategory("shop")}>
    <SiHomeassistantcommunitystore className="w-8 h-8 text-black"/>
    <h3>Shop</h3>
    </div>

    

    <button className='px-12 py-2 bg-[#f01f1f] text-white text-[18px] md:px-25 rounded-lg cursor-pointer absolute right-20 bottom-10' disabled={!category}
    onClick={()=>navigate("/listingpage3")}>Next</button>
    </div>

    </div>
    </div>
  )
}

export default ListingPage2
