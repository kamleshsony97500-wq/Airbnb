import React, { useContext, useState } from 'react'
import { userDataContext } from '../Context/UserContext'
import { listingDataContext } from '../Context/ListingContext'
import { useNavigate } from 'react-router-dom'
import { FaStar } from 'react-icons/fa6'
import { GiConfirmed } from "react-icons/gi"
import { FcCancel } from "react-icons/fc"
import { bookingDataContext } from '../Context/BookingContext'

const Card = ({ id, title, image1, image2, image3, rent, city, landMark, ratings, isBooked, host }) => {

  const { userData } = useContext(userDataContext)
  const { handleViewCard } = useContext(listingDataContext)
  const { cancelBooking } = useContext(bookingDataContext)

  const navigate = useNavigate()
  const [popup, setPopup] = useState(false)

  const handleClick = () => {
    if (userData) {
      handleViewCard(id)
    } else {
      navigate("/login")
    }
  }

  return (
    <div
      className="w-full max-w-80 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden relative flex flex-col cursor-pointer"
      onClick={() => !isBooked ? handleClick() : null}
    >

      {/* BOOKED BADGE */}
      {isBooked && (
        <div className="absolute top-2 right-2 bg-white/90 backdrop-blur px-2 py-1 rounded-full flex items-center gap-1 text-green-600 text-xs shadow">
          <GiConfirmed />
          Booked
        </div>
      )}

      {/* CANCEL BUTTON */}
      {isBooked && host === userData?._id && (
        <div
          className="absolute top-11 right-2 bg-white/90 backdrop-blur px-2 py-1 rounded-full flex items-center gap-1 text-red-500 text-xs shadow hover:bg-red-50"
          onClick={(e) => {
            e.stopPropagation()
            setPopup(true)
          }}
        >
          <FcCancel />
          Cancel
        </div>
      )}

      {/* POPUP */}
      {popup && (
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center z-20">
          <div className="bg-white w-[85%] p-4 rounded-xl shadow-lg flex flex-col gap-4 text-center">

            <span className="text-lg font-semibold text-gray-700">
              Cancel Booking?
            </span>

            <div className="flex justify-center gap-3">

              <button
                className="px-4 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600"
                onClick={() => {
                  cancelBooking(id)
                  setPopup(false)
                }}
              >
                Yes
              </button>

              <button
                className="px-4 py-1 bg-gray-200 rounded-lg hover:bg-gray-300"
                onClick={() => setPopup(false)}
              >
                No
              </button>

            </div>

          </div>
        </div>
      )}

      {/* IMAGE SLIDER (FIXED OVERFLOW) */}
      <div className="w-full h-65 flex overflow-hidden">
        {[image1, image2, image3].map((img, i) => (
          <img
            key={i}
            src={img}
            alt="hotel img"
            className="w-full h-65 object-cover shrink-0"
          />
        ))}
      </div>

      {/* CONTENT */}
      <div className="p-4 flex flex-col gap-2">

        <div className="flex justify-between items-center">

          <span className="text-sm font-semibold text-gray-700 truncate max-w-[70%]">
            {landMark.toUpperCase()}, {city.toUpperCase()}
          </span>

          <span className="flex items-center gap-1 text-sm text-gray-600">
            <FaStar className="text-red-500" />
            {ratings}
          </span>

        </div>

        <h3 className="text-base font-semibold text-gray-800 truncate">
          {title}
        </h3>

        <span className="text-lg font-bold text-[#986b6b]">
          ₹{rent}/day
        </span>

      </div>

    </div>
  )
}

export default Card