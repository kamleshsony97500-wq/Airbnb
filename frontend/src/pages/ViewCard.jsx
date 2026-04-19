import { useContext, useEffect, useState } from "react"
import { FaArrowLeftLong, FaStar } from "react-icons/fa6"
import { useNavigate } from "react-router-dom"
import { listingDataContext } from "../Context/ListingContext"
import { userDataContext } from "../Context/UserContext"
import { RxCross2 } from "react-icons/rx";
import axios from "axios"
import { authDataContext } from "../Context/AuthContext"
import { bookingDataContext } from "../Context/BookingContext"
import { toast } from "react-toastify"
import { FaHome, FaWifi, FaParking, FaUtensils, FaShuttleVan } from "react-icons/fa";
import { MdFreeBreakfast } from "react-icons/md";


const ViewCard = () => {
    const navigate = useNavigate()
    const {cardDetails,updating, setUpdating, deleting, setDeleting} = useContext(listingDataContext)
    const {userData} = useContext(userDataContext)
    const [updatePopup, setUpdatePopup] = useState(false)
    const [bookingPopup, setBookingPopup] = useState(false)
     const {serverUrl} = useContext(authDataContext)
    // for update ke liye //
    const [title, setTitle] = useState(cardDetails.title)
        const [description, setDescription] = useState(cardDetails.description)
        const [backendImage1, setBackendImage1] = useState(null)
        const [backendImage2, setBackendImage2] = useState(null)
        const [backendImage3, setBackendImage3] = useState(null)
        const [rent, setRent] = useState(cardDetails.rent)
        const [landMark, setLandMark] = useState(cardDetails.landMark)
        const [city, setCity] = useState(cardDetails.city)
        const [minDate, setMinDate] = useState("")
        const {checkIn, setCheckIn,
              checkOut, setCheckOut,
               night, setNight,
               total, setTotal,bookingData, setBookingData,
               handleBooking,booking, setBooking} = useContext(bookingDataContext)
        
        useEffect(()=>{
         if(checkIn && checkOut){
          let inDate = new Date(checkIn)
          let outDate = new Date(checkOut)
          let n = (outDate - inDate)/(24*60*60*1000)
          setNight(n)
          let airBnbCharge = (cardDetails.rent*(7/100))
          let tax = (cardDetails.rent*(7/100))

          if(n>0){
            setTotal((cardDetails.rent * n) + airBnbCharge + tax)
          }else{
            setTotal(0)
          }
         }
        }, [checkIn, checkOut, cardDetails, rent, total])

        useEffect(()=>{
            let today = new Date().toISOString().split("T")[0]
            setMinDate(today)
        }, [])
   
    const handleUpdateListing = async () =>{
        setUpdating(true)
        try {
    const formData = new FormData()
     formData.append("title", title)
     formData.append("description", description)
     if(backendImage1){formData.append("image1", backendImage1)}
     if(backendImage2){formData.append("image2", backendImage2)}
     if(backendImage3){formData.append("image3", backendImage3)}
     formData.append("rent", rent)
     formData.append("city", city)
     formData.append("landMark", landMark)
         
     const result = await axios.post(serverUrl+`/api/listing/update/${cardDetails._id}`, formData,
       {withCredentials:true})
       console.log(result)
      setUpdating(false)
      navigate("/")
       toast.success("Listing Updated!")
      
       setTitle("")
       setDescription("")
       setBackendImage1("")
       setBackendImage2("")
       setBackendImage3("")
       setCity("")
       setLandMark("")
       setRent("")
          
        } catch (error) {
          console.log(error)
           setUpdating(false)
           toast.error(error.response.data.message)
        }
     }


      const handleImage1 = (e) =>{
        let file = e.target.files[0]
        setBackendImage1(file)
     }

     const handleImage2 = (e) =>{
        let file = e.target.files[0]
        setBackendImage2(file)
     }

     const handleImage3 = (e) =>{
        let file = e.target.files[0]
        setBackendImage3(file)
     }


     const handleDeleteListing = async () =>{
      setDeleting(true)
        try {
          const result = await axios.delete(serverUrl+`/api/listing/delete/${cardDetails._id}`,
        {withCredentials:true})
      //   console.log(result)
        setDeleting(false)
        navigate("/")
        toast.success("Listing Delete!")
         
        } catch (error) {
           console.log(error)
           setDeleting(false)
           toast.error(error.response.data.message)
        }
     }

  return (
    <>
   <div
  className="fixed top-2 left-4 z-50 w-10 h-10 md:w-12 md:h-12 cursor-pointer bg-red-500 rounded-full flex items-center justify-center shadow-md hover:scale-110 transition"
  onClick={() => navigate("/")}
>
  <FaArrowLeftLong className="text-white text-lg md:text-xl" />
</div>

    <div className='w-full h-screen bg-white flex items-center justify-center gap-2.5 flex-col overflow-auto mt-14 md:mt-0'>
       
    {/* top name here */}
    <div className="w-full max-w-6xl px-4 md:mt-40">
  <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-md px-4 py-2 rounded-full shadow-sm border border-gray-100">

    <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>

    <h1 className="text-gray-800 font-semibold text-sm md:text-xl truncate">
      In{" "}
      <span className="text-red-500 font-bold">
        {cardDetails.landMark?.toUpperCase()}
      </span>
      ,{" "}
      <span className="text-gray-600">
        {cardDetails.city?.toUpperCase()}
      </span>
    </h1>

  </div>
</div>
    
        {/* image here */}
       <div className='w-[95%] h-90 flex items-center justify-center flex-col md:w-[80%] md:flex-row gap-2'>

  {/* MAIN IMAGE */}
  <div className='w-full h-[65%] md:w-[70%] md:h-full overflow-hidden rounded-xl border border-gray-200 shadow-sm'>
    <img
      src={cardDetails.image1}
      alt=""
      className='w-full h-full object-cover transition duration-500 hover:scale-110'
    />
  </div>

  {/* SIDE IMAGES */}
  <div className='w-full h-[50%] flex items-center justify-center md:w-[30%] md:h-full md:flex-col gap-2'>

    <div className='w-full h-full overflow-hidden rounded-xl border border-gray-200 shadow-sm'>
      <img
        src={cardDetails.image2}
        alt=""
        className='w-full h-full object-cover transition duration-500 hover:scale-110'
      />
    </div>

    <div className='w-full h-full overflow-hidden rounded-xl border border-gray-200 shadow-sm'>
      <img
        src={cardDetails.image3}
        alt=""
        className='w-full h-full object-cover transition duration-500 hover:scale-110'
      />
    </div>

  </div>

</div>
        
        {/* scripts here  */}
   <div className="w-full max-w-6xl px-4 mt-4 flex flex-col gap-4">

  {/* TITLE */}
  <div className='w-full flex items-start'>
    <h2 className='text-lg md:text-2xl font-bold text-gray-900 leading-snug'>
      {cardDetails.title.toUpperCase()}{" "}
      <span className="text-gray-500 font-medium">
        {cardDetails.category.toUpperCase()}
      </span>
      <span className="text-gray-400 text-sm md:text-base">
        , {cardDetails.landMark.toUpperCase()}
      </span>
    </h2>
  </div>

  {/* FEATURES (NEW ADDED) */}
  <div className="grid grid-cols-2 md:grid-cols-6 gap-3 mt-1 md:h-15">

  {/* ITEM */}
  <div className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 border border-gray-100 rounded-lg bg-white hover:border-red-400 hover:shadow-sm transition">
    <FaHome size={30} className="text-red-500" />
    Apartments
  </div>

  <div className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 border border-gray-100 rounded-lg bg-white hover:border-red-400 hover:shadow-sm transition">
    <MdFreeBreakfast size={30} className="text-red-500" />
    Breakfast
  </div>

  <div className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 border border-gray-100 rounded-lg bg-white hover:border-red-400 hover:shadow-sm transition">
    <FaParking size={30} className="text-red-500" />
    Parking
  </div>

  <div className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 border border-gray-100 rounded-lg bg-white hover:border-red-400 hover:shadow-sm transition">
    <FaUtensils size={30} className="text-red-500" />
    Restaurant
  </div>

  <div className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 border border-gray-100 rounded-lg bg-white hover:border-red-400 hover:shadow-sm transition">
    <FaShuttleVan size={30} className="text-red-500" />
    Airport Shuttle
  </div>

  <div className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 border border-gray-100 rounded-lg bg-white hover:border-red-400 hover:shadow-sm transition">
    <FaWifi size={30} className="text-red-500" />
    Free Wifi
  </div>

</div>

  {/* DESCRIPTION */}
  <div className='w-full'>
    <p className='text-sm md:text-base text-gray-700 leading-relaxed bg-gray-50 p-4 rounded-xl border border-gray-100 shadow-sm'>
      {cardDetails.description.toUpperCase()}
    </p>
  </div>

  {/* PRICE + BUTTON */}
  <div className="w-full flex items-center justify-between flex-wrap gap-3 mb-4">

    {/* PRICE */}
    <span className='text-lg md:text-2xl font-bold text-[#986b6b]'>
      ₹{cardDetails.rent}
      <span className='text-sm text-gray-500 font-medium'> / day</span>
    </span>

    {/* BUTTON */}
    <div className="flex items-center">

      {cardDetails.host == userData._id && (
        <button
          className='px-6 md:px-10 py-2 bg-red-500 text-white text-sm md:text-base rounded-lg shadow hover:bg-red-600 hover:scale-105 transition duration-300'
          onClick={() => setUpdatePopup(!updatePopup)}
        >
          Edit Listing
        </button>
      )}

      {cardDetails.host != userData._id && (
        <button
          className='px-6 md:px-10 py-2 bg-red-500 text-white text-sm md:text-base rounded-lg shadow hover:bg-red-600 hover:scale-105 transition duration-300'
          onClick={() => setBookingPopup(!bookingPopup)}
        >
          Reserve
        </button>
      )}

    </div>

  </div>

</div>


         {/* update listing page here */}
        {updatePopup && <div className="w-full h-full flex items-center justify-center bg-[#0000006c] absolute top-0 z-100 backdrop-blur-sm">
         <RxCross2 className="w-8 h-8 cursor-pointer bg-[red] absolute top-[6%] left-5 rounded-full flex items-center justify-center" onClick={()=>setUpdatePopup(false)}/>

          <form className='w-[90%] max-w-225 h-130 flex items-center justify-start flex-col    gap-3 overflow-auto mt-10 text-white bg-[#272727] p-5 rounded-lg'
          onSubmit={(e)=>{e.preventDefault()}}>
            
                 <div className='w-50 h-12 text-[20px] bg-[#f14242] text-white flex items-center justify-center rounded-[30px]  absolute top-[5%] right-2.5 shadow-lg cursor-pointer'>
                     SetUp Your Home 
                 </div>
                 {/* for Title */}
                 <div className='w-[90%] flex items-start justify-start flex-col gap-2'>
                   <label htmlFor="title" className='text-[20px]'>Title</label>
                     <input type="text" id='title' className='w-[90%] h-10 border-2 border-[#555656] rounded-lg text-[18px] px-5'  required placeholder='_bhk house or best title'
                     value={title}
                     onChange={(e)=>setTitle(e.target.value)}/>
                  </div>
         
                  <div className='w-[90%] flex items-start justify-start flex-col gap-2'>
                   <label htmlFor="des" className='text-[20px]'>Description</label>
                     <textarea id='des' className='w-[90%] h-20 border-2 border-[#555656] rounded-lg text-[18px] px-5'
                     value={description}
                     onChange={(e)=>setDescription(e.target.value)}>
                     </textarea>
                  </div>
         
                  <div className='w-[90%] flex items-start justify-start flex-col gap-2'>
                   <label htmlFor="image1" className='text-[20px]'>Image1</label>
                     <div className='flex items-center justify-start w-[90%] h-10 border-[#555656] border-2 rounded-[10px]'>
                         <input type="file" id='image1' className='w-full px-2.25 text-[15px]'  required onChange={handleImage1}/>
                         
                     </div>
                  </div>
         
                  <div className='w-[90%] flex items-start justify-start flex-col gap-2'>
                   <label htmlFor="image2" className='text-[20px]'>Image2</label>
                     <div className='flex items-center justify-start w-[90%] h-10 border-[#555656] border-2 rounded-[10px]'>
                         <input type="file" id='image2' className='w-full px-2.25 text-[15px]'  required onChange={handleImage2}
                        />
                     </div>
                  </div>
         
                  <div className='w-[90%] flex items-start justify-start flex-col gap-2'>
                   <label htmlFor="image3" className='text-[20px]'>Image3</label>
                     <div className='flex items-center justify-start w-[90%] h-10 border-[#555656] border-2 rounded-[10px]'>
                         <input type="file" id='image3' className='w-full px-2.25 text-[15px]'  required onChange={handleImage3}
                        />
                     </div>
                  </div>
         
         
                  <div className='w-[90%] flex items-start justify-start flex-col gap-2'>
                   <label htmlFor="rent" className='text-[20px]'>Rent</label>
                     <input type="number" id='rent' className='w-[90%] h-10 border-2 border-[#555656] rounded-lg text-[18px] px-5'  required placeholder='Rs.______/day'
                     value={rent}
                     onChange={(e)=>setRent(e.target.value)}/>
                  </div>
         
                  <div className='w-[90%] flex items-start justify-start flex-col gap-2'>
                   <label htmlFor="city" className='text-[20px]'>City</label>
                     <input type="text" id='city' className='w-[90%] h-10 border-2 border-[#555656] rounded-lg text-[18px] px-5'  required placeholder='ciyy,country'
                       value={city}
                     onChange={(e)=>setCity(e.target.value)}/>
                  </div>
         
                  <div className='w-[90%] flex items-start justify-start flex-col gap-2'>
                   <label htmlFor="landMark" className='text-[20px]'>LandMark</label>
                     <input type="text" id='landMark' className='w-[90%] h-10 border-2 border-[#555656] rounded-lg text-[18px] px-5'  required
                      value={landMark}
                     onChange={(e)=>setLandMark(e.target.value)}/>
                  </div>
         
                 <div className="w-full flex items-center justify-center gap-6 mt-3">
                   <button className='px-3 text-nowrap py-2.5 bg-[#f01f1f] text-white text-[15px] md:text-[18px] md:px-25 rounded-lg cursor-pointer mt-5' onClick={handleUpdateListing} disabled={updating}>
                    {updating? "Updating..." : "Update Listing"}
                  </button>

                  <button className='px-3 text-nowrap py-2.5 bg-[#f01f1f] text-white text-[15px] md:text-[18px] md:px-25 rounded-lg cursor-pointer mt-5' disabled={deleting}
                  onClick={handleDeleteListing}>
                   {deleting? "Deleting..." : "Delete Listing"}
                  </button>
                 
                 </div>
         
               </form>   
        </div>}

       {bookingPopup &&  <div className="w-full h-full flex items-center justify-center bg-[#f5ecec6c] flex-col absolute gap-5 top-0 z-100 backdrop-blur-sm md:flex-row md:gap-25" >
         <RxCross2 className="w-8 h-8 cursor-pointer bg-[red] absolute top-1 md:top-[6%] md:left-5 right-5 rounded-full flex items-center justify-center" onClick={()=>setBookingPopup(false)}/>
         
         <form className="max-w-md h-112 overflow-auto w-[90%] p-5 rounded-lg flex items-center justify-start flex-col gap-2.5 border border-[#dedddd] bg-[#f7fbfcfe]"
         onSubmit={(e)=>{
          e.preventDefault()
         }}>
          <h1 className="w-full items-center justify-center flex text-[25px] border-b border-[#a49898] py-2.5">
            Confirm & Book </h1>

            <div className="w-full h-[70%] rounded-lg mt-2.5 p-2.5">
             <h3 className="text-[19px] font-bold">Your Trip -</h3>

              <div className='w-[90%] flex md:items-start items-center mt-10 md:justify-center justify-start flex-col md:flex-row gap-6'>
                   <label htmlFor="checkin" className='md:text-[20px] text-[18px]'>CheckIn</label>
                     <input type="date" min={minDate} id='checkIn' className='w-50 h-10 border-2 border-[#555656] rounded-[10px] text-[15px] md:text-[18px] px-5 bg-transparent'  required
                      value={checkIn}
                     onChange={(e)=>setCheckIn(e.target.value)}/>
                  </div>

                <div className='w-[90%] flex md:items-start items-center mt-5 md:justify-center justify-start flex-col md:flex-row gap-2'>
                   <label htmlFor="checkout" className='md:text-[20px] text-[18px]'>CheckOut</label>
                     <input type="date" min={minDate} id='checkOut' className='w-50 h-10 border-2 border-[#555656] rounded-[10px] text-[15px] md:text-[18px] px-5 bg-transparent'  required
                      value={checkOut}
                     onChange={(e)=>setCheckOut(e.target.value)}/>
                  </div>

                   <div className="w-full flex items-center justify-center">
                    <button className='px-20 text-nowrap py-2.5 bg-[#f01f1f] text-white text-[18px] md:px-25 rounded-lg cursor-pointer mb-3 mt-6'
                    onClick={()=>handleBooking(cardDetails._id)} disabled={booking}>
                  {booking? "Booking..." : "Book Now"}
                  </button>
                   </div>
            </div>

            
         </form>

        {/* other container */}
         <div className="max-w-md h-112 bg-[#f7fbfcfe] p-5 w-[90%] flex items-center justify-center flex-col gap-2.5 border border-[#e2e1e1]">
          <div className="w-[95%] h-[30%] border border-[#abaaaa] flex items-center justify-center p-5 overflow-hidden gap-2 rounded-lg">
           <div className="w-17 h-22 flex items-center justify-center shrink-0 rounded-lg md:w-25 md:h-25"><img src={cardDetails.image1} alt="" className="w-full h-full rounded-lg"/></div>
           <div className="w-[80%] h-25 gap-1">
            <h1 className="w-[90%] truncate">
              {`IN ${cardDetails.landMark.toUpperCase()}, ${cardDetails.city.toUpperCase()}`}
            </h1>
            <h1>{cardDetails.title.toUpperCase()}</h1>
            <h1>{cardDetails.category.toUpperCase()}</h1>
             <h1 className="flex items-center justify-start gap-1">
            <FaStar className="text-[#eb6262]"/>
            {cardDetails.ratings}
           </h1>
           </div>
          </div>

          <div className="w-[95%] h-[60%] border border-[#abaaaa] flex items-start justify-start rounded-lg p-5 flex-col gap-4">
           <h1 className="text-[22px] font-semibold">Booking Price -</h1>
           <p className="w-full flex justify-between items-center px-5">
            <span className="font-semibold">
              {`₹${cardDetails.rent} X ${night} nights`}
            </span>
            <span>{cardDetails.rent*night}</span>
           </p>

           <p className="w-full flex justify-between items-center px-5">
            <span className="font-semibold">
             Tax
            </span>
            <span>{cardDetails.rent*7/100}</span>
           </p>

           <p className="w-full flex justify-between items-center px-5 border-b border-gray-500 pb-2.5">
            <span className="font-semibold">
              Airbnb Charge
            </span>
            <span>{cardDetails.rent*7/100}</span>
           </p>

           <p className="w-full flex justify-between items-center px-5">
            <span className="font-semibold">
            Total Price
            </span>
            <span>{total}</span>
           </p>
          </div>
         </div>
        </div>}


        </div>
        </>
  )
}

export default ViewCard
