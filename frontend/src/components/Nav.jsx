import logo1 from "../assets/logo1.png"
import { FiSearch } from "react-icons/fi";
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
import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { authDataContext } from "../Context/AuthContext";
import axios from "axios";
import { userDataContext } from "../Context/UserContext";
import { listingDataContext } from "../Context/ListingContext";


const Nav = () => {
    const [showPopup, setShowPopup] = useState(false)
    const navigate = useNavigate()
     const {serverUrl} = useContext(authDataContext)
    const {userData, setUserData} = useContext(userDataContext)
    const [cate, setCate] = useState()
    const {listingData, setListingData,newListingData, setNewListingData,handleSearch, searchData, handleViewCard} = useContext(listingDataContext)
    const [input, setInput] = useState("")

    const handleLogOut = async () =>{
       try {
        const result = await axios.post(serverUrl+"/api/auth/logout",
          {withCredentials:true})
          console.log(result)
          setUserData(null)
          // navigate("/login")
        
       } catch (error) {
         console.log(error)
       }
    }

    const handleCategory = async (category) =>{
     setCate(category)
     if(category=="trending"){
      setNewListingData(listingData)
     }else{
       setNewListingData(listingData.filter((list)=>list.category==category))
     }

    
    }

    useEffect(()=>{
       handleSearch(input)
    }, [input])

    const handleClick = async (id) =>{
     if(userData){
      handleViewCard(id)
     }else{
      navigate("/login")
     }
  }

  return (
    <>
    <div className="fixed top-0 bg-white z-20">
    <div className='w-screen min-h-20 border-b border-[#dcdcdc] md:px-10 flex items-center justify-between px-5'>
      <div><img src={logo1} alt="" className="w-30"/> </div>

     <div className="w-[35%] relative md:block hidden">
     <input type="text" className="w-full px-7 py-2.5 border-2 border-[#bdbaba] outline-none overflow-auto rounded-[30px] text-[17px]" placeholder="Any Where | Any Location | Any City"
     value={input}
     onChange={(e)=>setInput(e.target.value)}/>
     <button className="absolute p-2 rounded-full bg-[red] right-[3%] top-1.5">
        <FiSearch className="text-white w-5 h-5 cursor-pointer"
        /></button>
     </div>

     <div className="flex items-center justify-center gap-2.5 relative">
        <span className="text-[18px] rounded-[50px] cursor-pointer hover:bg-[#e7cccc] px-2 py-1 md:block hidden" onClick={()=>navigate("/listingpage1")}>
         List your home</span>

        <button className="px-5 flex items-center justify-center gap-2 py-2.5 border border-[#8d8c8c] rounded-[50px] hover:shadow-lg cursor-pointer"
        onClick={()=>setShowPopup(prev=>!prev)}>
       <span> <GiHamburgerMenu className="w-5 h-5"/></span>
       {userData == null &&  <span> <CgProfile className="w-6 h-6"/></span>}
      {userData != null &&  <span className="w-7 h-7 bg-[#080808] text-white rounded-full flex items-center justify-center">{userData?.name.slice(0,1)}</span>}
        </button> 

        {showPopup && 
         <div className="w-60 h-60 absolute  bg-slate-50 top-[110%] right-[2%] border border-[#aaa9a9] z-10 rounded-lg md:right-[10%]">
         <ul className="w-full h-full text-[17px] flex items-start flex-col justify-around py-2.5">
            {!userData && <li className="w-full px-3 py-2.5 hover:bg-[#f4f3f3] cursor-pointer"
            onClick={()=>{navigate("/login"); setShowPopup(false)}}>Login</li>}
            
            {userData && <li className="w-full px-3 py-2.5 hover:bg-[#f4f3f3] cursor-pointer"
            onClick={()=>{handleLogOut(); setShowPopup(false)}}>Logout</li>}
            <li className="w-full px-3">
             <div className="w-full h-px bg-[#c1c0c0]"></div>
            </li>

            <li className="w-full px-3 py-2.5 hover:bg-[#f4f3f3] cursor-pointer"
            onClick={()=>{navigate("/listingpage1"); setShowPopup(false)}}>List your home</li>
            <li className="w-full px-3 py-2.5 hover:bg-[#f4f3f3] cursor-pointer"
             onClick={()=>{navigate("/mylisting"); setShowPopup(false)}}>My Listing</li>
            <li className="w-full px-3 py-2.5 hover:bg-[#f4f3f3] cursor-pointer"
            onClick={()=>{navigate("/mybooking"); setShowPopup(false)}}>My Booking</li>
         </ul>
        </div>}
     </div> 


     {searchData?.length>0 && <div className="w-screen h-112 flex flex-col gap-5 absolute top-[50%] overflow-auto left-0 justify-start items-center">
      <div className="max-w-175 w-screen h-75 overflow-hidden flex flex-col bg-[#fefdfd] p-5 rounded-lg border border-[#a2a1a1] cursor-pointer">
       {
        searchData.map((search)=>(
          <div className="border-b border-[black] p-2.5"
          onClick={()=>handleClick(search._id)}>
           {search.title} in {search.landMark} in {search.city}, {search.category}
          </div>
        ))
       }
      </div>
     </div>}
     </div>

    {/* for mobile ke liye */}
     <div className="w-full flex items-center justify-center h-15 md:hidden">
     <div className="w-[80%] relative">
     <input type="text" className="w-full px-7 py-2.5 border-2 border-[#bdbaba] outline-none overflow-auto rounded-[30px] text-[17px]" placeholder="Any Where | Any Location | Any City"
      value={input}
     onChange={(e)=>setInput(e.target.value)}/>
     <button className="absolute p-2 rounded-full bg-[red] right-[3%] top-1.5">
        <FiSearch className="text-white w-5 h-5 cursor-pointer"/></button>
     </div>
     </div>
     
     {/* for all icons list  */}
     <div className="w-screen h-20 bg-white gap-10 flex items-center justify-start cursor-pointer overflow-auto md:justify-center px-4">
      <div className={`flex items-center justify-center flex-col border-[#a6a5a5] hover:border-b text-[13px] ${cate=="trending" ? "border-b-2 border-[#a6a5a5]" : ""}`}
       onClick={()=>{handleCategory("trending"); setCate("")}}>
        <MdWhatshot className="w-8 h-8 text-black"/>
        <h3>Trending</h3>
      </div>

       <div className={`flex items-center justify-center flex-col border-[#a6a5a5] hover:border-b text-[13px] ${cate=="villa" ? "border-b-2 border-[#a6a5a5]" : ""}`}
       onClick={()=>handleCategory("villa")}>
        <GiFamilyHouse className="w-8 h-8 text-black"/>
        <h3>Villa</h3>
      </div>

       <div className={`flex items-center justify-center flex-col border-[#a6a5a5] hover:border-b text-[13px] ${cate=="farmHouse" ? "border-b-2 border-[#a6a5a5]" : ""}`}
       onClick={()=>handleCategory("farmHouse")}>
        <FaTreeCity className="w-8 h-8 text-black"/>
        <h3>Farm House</h3>
      </div>

       <div className={`flex items-center justify-center flex-col border-[#a6a5a5] hover:border-b text-[13px] ${cate=="poolHouse" ? "border-b-2 border-[#a6a5a5]" : ""}`}
       onClick={()=>handleCategory("poolHouse")}>
        <MdOutlinePool className="w-8 h-8 text-black"/>
        <h3>Pool House</h3>
      </div>

       <div className={`flex items-center justify-center flex-col border-[#a6a5a5] hover:border-b text-[13px] ${cate=="rooms" ? "border-b-2 border-[#a6a5a5]" : ""}`}
       onClick={()=>handleCategory("rooms")}>
        <MdBedroomParent className="w-8 h-8 text-black"/>
        <h3>Rooms</h3>
      </div>

       <div className={`flex items-center justify-center flex-col border-[#a6a5a5] hover:border-b text-[13px] ${cate=="flat" ? "border-b-2 border-[#a6a5a5]" : ""}`}
       onClick={()=>handleCategory("flat")}>
        <BiBuildingHouse className="w-8 h-8 text-black"/>
        <h3>Flat</h3>
      </div>

       <div className={`flex items-center justify-center flex-col border-[#a6a5a5] hover:border-b text-[13px] ${cate=="pg" ? "border-b-2 border-[#a6a5a5]" : ""}`}
       onClick={()=>handleCategory("pg")}>
        <IoBedOutline className="w-8 h-8 text-black"/>
        <h3>PG</h3>
      </div>

       <div className={`flex items-center justify-center flex-col border-[#a6a5a5] hover:border-b text-[13px] ${cate=="cabin" ? "border-b-2 border-[#a6a5a5]" : ""}`}
       onClick={()=>handleCategory("cabin")}>
        <GiWoodCabin className="w-8 h-8 text-black"/>
        <h3>Cabin</h3>
      </div>

       <div className={`flex items-center justify-center flex-col border-[#a6a5a5] hover:border-b text-[13px] ${cate=="shop" ? "border-b-2 border-[#a6a5a5]" : ""}`}
       onClick={()=>handleCategory("shop")}>
        <SiHomeassistantcommunitystore className="w-8 h-8 text-black"/>
        <h3>Shop</h3>
      </div>
    </div>
    </div>
    </>
  )
}

export default Nav
