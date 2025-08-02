import React from 'react'
import { createContext } from 'react'
 export const AuthContextData = createContext()
 const serverUrl="http://localhost:8000";
 let value = {
   serverUrl
 }
const AuthContext = ({children}) => {
   
  return (
    <div>
    <AuthContextData.Provider value={value}>
      {children}
      </AuthContextData.Provider>
    </div>
  )
}

export default AuthContext
