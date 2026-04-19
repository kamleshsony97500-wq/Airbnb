import React, { useContext } from 'react'
import { FaArrowLeftLong } from 'react-icons/fa6'
import { useNavigate } from 'react-router-dom'
import { listingDataContext } from '../Context/ListingContext'

const ListingPage1 = () => {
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
     city, setCity,} = useContext(listingDataContext)

     const handleImage1 = (e) =>{
        let file = e.target.files[0]
        setBackendImage1(file)
        setFrontendImage1(URL.createObjectURL(file))
     }

     const handleImage2 = (e) =>{
        let file = e.target.files[0]
        setBackendImage2(file)
        setFrontendImage2(URL.createObjectURL(file))
     }

     const handleImage3 = (e) =>{
        let file = e.target.files[0]
        setBackendImage3(file)
        setFrontendImage3(URL.createObjectURL(file))
     }


  return (
    <div className='w-full h-screen bg-white flex items-center justify-center relative overflow-auto'>
      <form className='w-[90%] max-w-225 h-100 flex items-center justify-start flex-col md:items-start gap-3 overflow-auto mt-10'
      onSubmit={(e)=>{e.preventDefault()
        navigate("/listingpage2")
      }}>
       <div className="w-12 h-12 cursor-pointer bg-[red] absolute top-[5%] left-5 rounded-full flex items-center justify-center"><FaArrowLeftLong size={25} color="white" 
        onClick={()=>navigate("/")}/></div>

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
                <input type="file" id='image1' className='w-full px-2.25 text-[15px]'  required
                onChange={handleImage1} />
            </div>
         </div>

         <div className='w-[90%] flex items-start justify-start flex-col gap-2'>
          <label htmlFor="image2" className='text-[20px]'>Image2</label>
            <div className='flex items-center justify-start w-[90%] h-10 border-[#555656] border-2 rounded-[10px]'>
                <input type="file" id='image2' className='w-full px-2.25 text-[15px]'  required
                onChange={handleImage2} />
            </div>
         </div>

         <div className='w-[90%] flex items-start justify-start flex-col gap-2'>
          <label htmlFor="image3" className='text-[20px]'>Image3</label>
            <div className='flex items-center justify-start w-[90%] h-10 border-[#555656] border-2 rounded-[10px]'>
                <input type="file" id='image3' className='w-full px-2.25 text-[15px]'  required 
                onChange={handleImage3}/>
            </div>
         </div>


         <div className='w-[90%] flex items-start justify-start flex-col gap-2'>
          <label htmlFor="rent" className='text-[20px]'>Rent</label>
            <input type="number" id='rent' className='w-[90%] h-10 border-2 border-[#555656] rounded-lg text-[18px] px-5'  required placeholder='Rs.______/day'
             value={rent}
            onChange={(e)=>setRent(e.target.value)} />
         </div>

         <div className='w-[90%] flex items-start justify-start flex-col gap-2'>
          <label htmlFor="city" className='text-[20px]'>City</label>
            <input type="text" id='city' className='w-[90%] h-10 border-2 border-[#555656] rounded-lg text-[18px] px-5'  required placeholder='ciyy,country'
             value={city}
            onChange={(e)=>setCity(e.target.value)} />
         </div>

         <div className='w-[90%] flex items-start justify-start flex-col gap-2'>
          <label htmlFor="landMark" className='text-[20px]'>LandMark</label>
            <input type="text" id='landMark' className='w-[90%] h-10 border-2 border-[#555656] rounded-lg text-[18px] px-5'  required
             value={landMark}
            onChange={(e)=>setLandMark(e.target.value)} />
         </div>

         <button className='px-12 py-2.5 bg-[#f01f1f] text-white text-[18px] md:px-25 rounded-lg cursor-pointer mt-5'>Next</button>

      </form>
    </div>
  )
}

export default ListingPage1
