import React, { useContext, useState } from 'react'
import { GiConfirmed } from 'react-icons/gi'
import { bookingDataContext } from '../Context/BookingContext'
import { useNavigate } from 'react-router-dom'
import Star from '../components/Star'
import { authDataContext } from '../Context/AuthContext'
import axios from 'axios'
import { userDataContext } from '../Context/UserContext'
import { listingDataContext } from '../Context/ListingContext'

const Booked = () => {
    const {bookingData} = useContext(bookingDataContext)
    const navigate = useNavigate()
    const [star, setStar] = useState(null)
     const {serverUrl} = useContext(authDataContext)
     const {getCurrentUser} = useContext(userDataContext)
      const {getListing, cardDetails} = useContext(listingDataContext)
     

    const handleRatings = async (id) =>{
        try {
            const result = await axios.post(serverUrl+`/api/listing/ratings/${id}`,{
                ratings:star
            }, {withCredentials:true})
            console.log(result)
            await getCurrentUser()
            await getListing()
            navigate("/")

        } catch (error) {
        console.log(error)
        }
    }

    const handleStar = async (value) =>{
       setStar(value)
       console.log("you rated", value)
    }
  return (
    <div className='w-screen min-h-screen flex items-center justify-center gap-2 bg-slate-200 flex-col'>
      <div className='w-[95%] max-w-125 h-90 bg-white flex items-center justify-center border border-[#b5b5b5] flex-col gap-5 p-5 md:w-[80%] rounded-lg'>
        <div className='w-full h-[50%] text-[20px] flex items-center justify-center flex-col gap-5 font-semibold'>
         <GiConfirmed className='w-25 h-25 text-[green]'/> Booking Confirmed
        </div>
        <div className='w-full flex items-center justify-between text-[16px] md:text-[18px]'>
         <span>Booking Id :</span><span>{bookingData._id}</span>
        </div>

        <div className='w-full flex items-center justify-between text-[16px] md:text-[18px]'>
         <span>Owners Details :</span><span>{bookingData.host.email}</span>
        </div>

        <div className='w-full flex items-center justify-between text-[16px] md:text-[18px]'>
         <span>Total Rent :</span><span>₹{bookingData.totalRent}</span>
        </div>
      </div>

       <div className='w-[95%] max-w-150 h-50 bg-white flex items-center justify-center border border-[#b5b5b5] flex-col gap-5 p-5 md:w-[80%] rounded-lg'>
        <h1 className='text-[18px]'>{star} out of 5 Rating</h1>
        <Star  onRate={handleStar}/>
         <button  className='px-12 py-2.5 bg-[#f01f1f] text-white text-[18px] md:px-25 rounded-lg cursor-pointer mt-5' onClick={()=>handleRatings(cardDetails._id)}>Submit</button>

        </div>
        <button  className='px-12 py-2.5 bg-[#f01f1f] text-white text-[18px] md:px-25 rounded-lg cursor-pointer mt-2 absolute text-nowrap top-2 right-5' onClick={()=>navigate("/")}>
        Back to Home</button>
    </div>
  )
}

export default Booked
