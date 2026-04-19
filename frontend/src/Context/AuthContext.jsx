import React, { useState } from 'react'
import { createContext } from 'react'
export const authDataContext = createContext()

const AuthContext = ({children}) => {
    const serverUrl = "http://localhost:8000"

    const [loading, setLoading] = useState(false)

    const values = {
        serverUrl,
        loading,
        setLoading
    }
  return (
    <div>
      <authDataContext.Provider value={values}>
          {children}
      </authDataContext.Provider>
    </div>
  )
}

export default AuthContext
