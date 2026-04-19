import React, { createContext, useContext, useState } from 'react'
import { authDataContext } from './AuthContext'
import axios from 'axios'
import { userDataContext } from './UserContext'
import { listingDataContext } from './ListingContext'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

export const bookingDataContext = createContext()
const BookingContext = ({children}) => {
    const [checkIn, setCheckIn] = useState("")
    const [checkOut, setCheckOut] = useState("")
    const [total, setTotal] = useState(0)
    const [night, setNight] = useState(0)
    const {serverUrl} = useContext(authDataContext)
    const {getCurrentUser} = useContext(userDataContext)
    const {getListing} = useContext(listingDataContext)
    const [bookingData, setBookingData] = useState([])
    const [booking, setBooking] = useState(false)
    const navigate = useNavigate()

    const handleBooking = async (id) =>{
      setBooking(true)
       try {
        const result = await axios.post(serverUrl+`/api/booking/create/${id}`, 
        {
            checkIn, checkOut, totalRent:total

        }, {withCredentials:true})
        // console.log(result)
        await getCurrentUser()
        await getListing()
        setBookingData(result.data)
        setBooking(false)
        navigate("/booked")
        toast.success("Booking Successfully")
        
       } catch (error) {
         console.log(error)
          setBookingData(null)
          setBooking(false)
           toast.error(error.response.data.message)
       }
    }

    const cancelBooking = async (id) => {
          try {
           const result = await axios.delete(serverUrl+`/api/booking/cancel/${id}`,{withCredentials:true})
            console.log(result.data)
            await getCurrentUser()
            await getListing()
            toast.success("CancelBooking Successfully")

          } catch (error) {
            console.log(error)
            toast.error(error.response.data.message)
          }
    }

    const values = {
     checkIn, setCheckIn,
     checkOut, setCheckOut,
     night, setNight,
     total, setTotal,
     bookingData, setBookingData,
     handleBooking,cancelBooking,
     booking, setBooking
    }
  return (
    <div>
      <bookingDataContext.Provider value={values}>
        {children}
      </bookingDataContext.Provider>
    </div>
  )
}

export default BookingContext
