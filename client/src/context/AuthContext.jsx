import { createContext, useCallback, useEffect, useMemo, useState } from 'react'
import authService from '../services/authService'

export const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  // সাইট খুললে একবার জিজ্ঞেস করি: cookie দেখে backend কি আমাকে চেনে?
  useEffect(() => {
    let isActive = true

    const checkSession = async () => {
      try {
        const admin = await authService().getCurrentAdmin()

        if (isActive) setUser(admin)
      } catch {
        // 401 মানে "লগইন করা নেই": সাধারণ দর্শকের জন্য এটাই স্বাভাবিক
        if (isActive) setUser(null)
      } finally {
        if (isActive) setIsLoading(false)
      }
    }

    checkSession()

    return () => {
      isActive = false
    }
  }, [])

  const login = useCallback(async (email, password) => {
    const admin = await authService().login(email, password)

    setUser(admin)

    return admin
  }, [])

  const logout = useCallback(async () => {
    try {
      await authService().logout()
    } catch {
      // নেটওয়ার্ক না থাকলেও এই browser-এ user মুছে দিই
    } finally {
      setUser(null)
    }
  }, [])

  const value = useMemo(
    () => ({ user, isLoading, login, logout }),
    [user, isLoading, login, logout]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}