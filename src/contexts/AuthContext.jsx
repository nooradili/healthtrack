import React, { createContext, useContext, useReducer } from 'react'
import { fetchUserData } from '../api/mockServer'


const AuthContext = createContext()

const initialState = { user: null, loading: false }

function reducer(state, action) {
  switch(action.type) {
    case 'LOGIN_START': return { ...state, loading: true }
    case 'LOGIN_SUCCESS': return { ...state, loading: false, user: action.payload }
    case 'LOGOUT': return { ...state, user: null }
    default: return state
  }
}

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState)

  const login = async (email, password) => {
    dispatch({ type: 'LOGIN_START' })
    // هنا نستخدم mock fetchUserData (يمكنك استبدالها بطلب Axios إلى backend)
    const res = await fetchUserData()
    // بسيط: نقبل أي كلمة مرور لمحاكاة
    dispatch({ type: 'LOGIN_SUCCESS', payload: res.data })
    return res.data
  }
  const logout = () => dispatch({ type: 'LOGOUT' })

  return (
    <AuthContext.Provider value={{ user: state.user, loading: state.loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
