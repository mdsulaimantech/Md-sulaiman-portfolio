import { createContext, useState } from 'react'
import { BACKEND_NOT_CONNECTED_MESSAGE } from '../services/api'

export const AuthContext = createContext(null)

// Dev-only admin preview: শুধু `npm run dev`-এ এবং flag "true" হলে কাজ করবে।
// `npm run build`-এ import.meta.env.DEV false হয়, তাই production-এ কখনো খুলবে না।
const isAdminPreview =
  import.meta.env.DEV && import.meta.env.VITE_ADMIN_PREVIEW === 'true'

const PREVIEW_USER = { name: 'Preview Admin', role: 'preview' }

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(isAdminPreview ? PREVIEW_USER : null)

  // Backend JWT login এখনো যুক্ত হয়নি। তাই কোনো fake login হবে না।
  const login = async () => {
    throw new Error(BACKEND_NOT_CONNECTED_MESSAGE)
  }

  const logout = () => {
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}