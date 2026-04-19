import React from 'react'
import { useContext } from 'react'
import { useState } from 'react'
import { createContext } from 'react'
import { authDataContext } from './AuthContext'
import axios from 'axios'
import { useEffect } from 'react'

export const userDataContext = createContext()


const UserContext = ({children}) => {
  const [userData, setUserData] = useState(null)
  const {serverUrl} = useContext(authDataContext)


  const getCurrentUser = async () =>{
     try {
      const result = await axios.get(serverUrl+"/api/user/currentuser", 
        {withCredentials:true})
        console.log(result)
        setUserData(result.data)
      
  
     } catch (error) {
       console.log(error)
        setUserData(null)
     }
   }
  
  useEffect(()=>{
    getCurrentUser()
  }, [])


  const values = {
   userData,
   setUserData,
   getCurrentUser
  }

  
  return (
    <div>
      <userDataContext.Provider value={values}>
        {children}
      </userDataContext.Provider>
    </div>
  )
}

export default UserContext
