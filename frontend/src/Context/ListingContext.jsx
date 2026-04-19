import React, { createContext, useContext, useEffect } from 'react'
import { useState } from 'react'
import axios from 'axios'
import { authDataContext } from './AuthContext'
import { data, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

export const listingDataContext = createContext()

const ListingContext = ({children}) => {
    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")
    const [frontendImage1, setFrontendImage1] = useState(null)
    const [frontendImage2, setFrontendImage2] = useState(null)
    const [frontendImage3, setFrontendImage3] = useState(null)
    const [backendImage1, setBackendImage1] = useState(null)
    const [backendImage2, setBackendImage2] = useState(null)
    const [backendImage3, setBackendImage3] = useState(null)
    const [rent, setRent] = useState("")
    const [category, setCategory] = useState("")
    const [landMark, setLandMark] = useState("")
    const [city, setCity] = useState("")
    const {serverUrl} = useContext(authDataContext)
    const [adding, setAdding] = useState(false)
    const [updating, setUpdating] = useState(false)
    const navigate = useNavigate()
    const [listingData, setListingData] = useState([])
    const [newListingData, setNewListingData] = useState([])
    const [cardDetails, setCardDetails] = useState(null)
    const [deleting, setDeleting] = useState(false)
    const [searchData, setSearchData] = useState([])

   const handleAddListing = async () =>{
    setAdding(true)
        try {
    const formData = new FormData()
     formData.append("title", title)
     formData.append("description", description)
     formData.append("image1", backendImage1)
     formData.append("image2", backendImage2)
     formData.append("image3", backendImage3)
     formData.append("rent", rent)
     formData.append("city", city)
     formData.append("landMark", landMark)
     formData.append("category", category)
         
     const result = await axios.post(serverUrl+"/api/listing/add", formData,
       {withCredentials:true})
      //  console.log(result)
       setAdding(false)
       navigate("/")
       toast.success("AddListing Successfully!")

       setTitle("")
       setDescription("")
       setFrontendImage1("")
       setFrontendImage2("")
       setFrontendImage3("")
       setBackendImage1("")
       setBackendImage2("")
       setBackendImage3("")
       setCategory("")
       setCity("")
       setLandMark("")
       setRent("")
          
        } catch (error) {
          console.log(error)
           setAdding(false)
           toast.error(error.response.data.message)
        }
     }

     const handleViewCard = async (id) => {
        try {
          const result = await axios.get(`${serverUrl}/api/listing/findlistingbyid/${id}`, {withCredentials:true})
          console.log(result.data)
          setCardDetails(result.data)
          navigate("/viewcard")
        } catch (error) {
          console.log(error)
        }
     }

     const getListing = async () => {
       try {
        const result = await axios.get(serverUrl+"/api/listing/get",
           {withCredentials:true})
        //  console.log(result)
         setListingData(result.data)
         setNewListingData(result.data)
        
       } catch (error) {
          console.log(error)
       }
     }


     const handleSearch = async (data) => {
        try {
           const result = await axios.get(serverUrl+`/api/listing/search?query=${data}`,)
         console.log(result)
         setSearchData(result.data)
          
        } catch (error) {
           console.log(error)
            setSearchData(null)
        }
     }

     useEffect(()=>{
      getListing()
     }, [adding, updating, deleting])
     

const values = {
     title, setTitle,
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
     city, setCity,
     handleAddListing,
     adding, setAdding,
     getListing,
     listingData, setListingData,
     newListingData, setNewListingData,
     handleViewCard,
     cardDetails, setCardDetails,
     updating,setUpdating,
     deleting,setDeleting,
     handleSearch,
     searchData, setSearchData
    }
  return (
    <div>
     <listingDataContext.Provider value={values}>
        {children}
    </listingDataContext.Provider> 
    </div>
  )
}

export default ListingContext
